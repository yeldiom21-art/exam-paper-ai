"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { extractTextFromPDF } from "@/lib/pdf-parser"

type ExamFormat = "30" | "70"
type SyllabusMethod = "paste" | "upload"

export default function CreatePaperPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [examFormat, setExamFormat] = useState<ExamFormat>("30")
  const [courseName, setCourseName] = useState("")
  const [courseCode, setCourseCode] = useState("")
  const [examTitle, setExamTitle] = useState("")
  const [syllabusMethod, setSyllabusMethod] = useState<SyllabusMethod>("paste")
  const [syllabusText, setSyllabusText] = useState("")
  const [uploadedFileName, setUploadedFileName] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [parsingPDF, setParsingPDF] = useState(false)

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const validTypes = ["application/pdf", "text/plain"]
    if (!validTypes.includes(file.type) && !file.name.endsWith(".pdf")) {
      setError("Please upload a PDF or text file")
      return
    }

    setParsingPDF(true)
    setError("")

    try {
      const text = await extractTextFromPDF(file)
      setSyllabusText(text)
      setUploadedFileName(file.name)
    } catch (err) {
      console.error("[v0] File upload error:", err)
      const errorMessage = err instanceof Error ? err.message : "Error reading file"
      setError(errorMessage)
      setSyllabusText("")
      setUploadedFileName("")
    } finally {
      setParsingPDF(false)
    }
  }

  const handleContinue = async () => {
    if (step === 1) {
      if (!courseName || !courseCode || !examTitle) {
        setError("Please fill all fields")
        return
      }
      setError("")
      setStep(2)
    } else if (step === 2) {
      if (!syllabusText.trim()) {
        setError("Please enter or upload syllabus content")
        return
      }
      setLoading(true)
      setError("")
      try {
        const response = await fetch("/api/generate-questions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            syllabus: syllabusText,
            courseCode,
            courseName,
            examFormat,
            marks: examFormat,
          }),
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.error || "Failed to generate questions")
        }

        sessionStorage.setItem("generatedQuestions", JSON.stringify(data.questions))
        sessionStorage.setItem(
          "paperDetails",
          JSON.stringify({
            courseName,
            courseCode,
            examTitle,
            examFormat,
          }),
        )

        router.push("/review-paper")
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error generating paper")
        setLoading(false)
      }
    }
  }

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-dark">
      <div className="sticky top-0 z-10 flex items-center bg-background-dark p-4 pb-2 justify-between border-b border-slate-800">
        <Link href="/dashboard">
          <button className="text-white flex size-12 shrink-0 items-center justify-start -ml-2 hover:bg-slate-800 rounded-full transition-colors">
            <span className="text-2xl">←</span>
          </button>
        </Link>
        <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
          Create New Exam Paper
        </h2>
        <div className="flex size-12 shrink-0 items-center"></div>
      </div>

      <div className="flex-grow p-4 space-y-6">
        <div className="flex w-full flex-row items-center justify-center gap-3 py-2">
          <div className={`h-2 w-8 rounded-full ${step >= 1 ? "bg-blue-600" : "bg-slate-700"}`}></div>
          <div className={`h-2 w-8 rounded-full ${step >= 2 ? "bg-blue-600" : "bg-slate-700"}`}></div>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-red-400 text-sm">{error}</div>
        )}

        {step === 1 && (
          <div className="bg-slate-900/40 rounded-xl p-4 space-y-4">
            <h3 className="text-white text-lg font-bold leading-tight tracking-[-0.015em]">
              Step 1: Select Format & Details
            </h3>

            <p className="text-slate-300 text-base font-normal leading-normal pt-2">Choose the exam format.</p>
            <div className="flex gap-2 rounded-lg bg-slate-800 p-1">
              <label className="flex cursor-pointer h-12 grow items-center justify-center overflow-hidden rounded-md px-2 has-[:checked]:bg-blue-600 has-[:checked]:shadow-md has-[:checked]:text-white text-slate-400 text-sm font-medium leading-normal transition-colors">
                <span className="truncate">30 Marks (Unit Test)</span>
                <input
                  type="radio"
                  name="exam_format"
                  value="30"
                  checked={examFormat === "30"}
                  onChange={(e) => setExamFormat(e.target.value as ExamFormat)}
                  className="invisible w-0"
                />
              </label>
              <label className="flex cursor-pointer h-12 grow items-center justify-center overflow-hidden rounded-md px-2 has-[:checked]:bg-blue-600 has-[:checked]:shadow-md has-[:checked]:text-white text-slate-400 text-sm font-medium leading-normal transition-colors">
                <span className="truncate">70 Marks (Final Exam)</span>
                <input
                  type="radio"
                  name="exam_format"
                  value="70"
                  checked={examFormat === "70"}
                  onChange={(e) => setExamFormat(e.target.value as ExamFormat)}
                  className="invisible w-0"
                />
              </label>
            </div>

            <div className="space-y-4 pt-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Course Name</label>
                <input
                  type="text"
                  value={courseName}
                  onChange={(e) => setCourseName(e.target.value)}
                  placeholder="e.g. Advanced Java Programming"
                  className="block w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Course Code</label>
                <input
                  type="text"
                  value={courseCode}
                  onChange={(e) => setCourseCode(e.target.value)}
                  placeholder="e.g. 22517"
                  className="block w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Exam Title</label>
                <input
                  type="text"
                  value={examTitle}
                  onChange={(e) => setExamTitle(e.target.value)}
                  placeholder="e.g. Winter 2024 Examination"
                  className="block w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-colors"
                />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="bg-slate-900/40 rounded-xl p-4 space-y-4">
            <h3 className="text-white text-lg font-bold leading-tight tracking-[-0.015em]">Step 2: Provide Syllabus</h3>
            <p className="text-slate-300 text-base font-normal leading-normal">
              Choose your preferred method to add the syllabus.
            </p>

            <div className="flex gap-2 rounded-lg bg-slate-800 p-1">
              <label className="flex cursor-pointer h-12 grow items-center justify-center overflow-hidden rounded-md px-2 has-[:checked]:bg-slate-700 has-[:checked]:shadow-md has-[:checked]:text-white text-slate-400 text-sm font-medium leading-normal transition-colors">
                <span className="truncate">Paste Text</span>
                <input
                  type="radio"
                  name="syllabus_method"
                  value="paste"
                  checked={syllabusMethod === "paste"}
                  onChange={(e) => setSyllabusMethod(e.target.value as SyllabusMethod)}
                  className="invisible w-0"
                />
              </label>
              <label className="flex cursor-pointer h-12 grow items-center justify-center overflow-hidden rounded-md px-2 has-[:checked]:bg-slate-700 has-[:checked]:shadow-md has-[:checked]:text-white text-slate-400 text-sm font-medium leading-normal transition-colors">
                <span className="truncate">Upload PDF</span>
                <input
                  type="radio"
                  name="syllabus_method"
                  value="upload"
                  checked={syllabusMethod === "upload"}
                  onChange={(e) => setSyllabusMethod(e.target.value as SyllabusMethod)}
                  className="invisible w-0"
                />
              </label>
            </div>

            <div className="pt-2">
              {syllabusMethod === "paste" ? (
                <textarea
                  value={syllabusText}
                  onChange={(e) => setSyllabusText(e.target.value)}
                  placeholder="Paste your syllabus content here..."
                  rows={8}
                  className="block w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-colors resize-none"
                />
              ) : (
                <div className="space-y-3">
                  <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-slate-700 rounded-lg cursor-pointer bg-slate-800/30 hover:bg-slate-800/50 transition-colors">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <span className="text-2xl mb-2">📄</span>
                      <p className="text-sm text-slate-400">
                        {parsingPDF ? "Parsing PDF..." : "Click to upload PDF or drag and drop"}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">PDF or text files only</p>
                    </div>
                    <input
                      type="file"
                      accept=".pdf,.txt"
                      onChange={handleFileUpload}
                      disabled={parsingPDF}
                      className="hidden"
                    />
                  </label>

                  {uploadedFileName && (
                    <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3 flex items-center gap-2">
                      <span className="text-green-400 text-sm">✓ Uploaded: {uploadedFileName}</span>
                    </div>
                  )}

                  {syllabusText && (
                    <textarea
                      value={syllabusText}
                      onChange={(e) => setSyllabusText(e.target.value)}
                      placeholder="Extracted syllabus content (you can edit it)..."
                      rows={6}
                      className="block w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-colors resize-none"
                    />
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="sticky bottom-0 w-full p-4 bg-background-dark border-t border-slate-800">
        <div className="flex gap-2">
          {step === 2 && (
            <button
              onClick={() => setStep(1)}
              disabled={loading || parsingPDF}
              className="flex-1 rounded-lg bg-slate-800 px-6 py-3 text-center text-base font-bold text-white hover:bg-slate-700 disabled:bg-slate-800/50 transition-colors"
            >
              Back
            </button>
          )}
          <button
            onClick={handleContinue}
            disabled={loading || parsingPDF}
            className="flex-1 rounded-lg bg-blue-600 px-6 py-3 text-center text-base font-bold text-white hover:bg-blue-700 disabled:bg-blue-600/50 transition-colors flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <span className="animate-spin">⏳</span>
                Generating...
              </>
            ) : parsingPDF ? (
              <>
                <span className="animate-spin">⏳</span>
                Parsing PDF...
              </>
            ) : (
              <>
                <span>Continue</span>
                <span>→</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
