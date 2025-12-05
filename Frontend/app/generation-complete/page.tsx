"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { downloadJSON, downloadCSV, downloadPDF } from "@/lib/export-utils"

export default function GenerationCompletePage() {
  const [questions, setQuestions] = useState<any[]>([])
  const [paperDetails, setPaperDetails] = useState<any>(null)
  const [loading, setLoading] = useState<string | null>(null)
  const [error, setError] = useState("")

  useEffect(() => {
    try {
      const savedQuestions = sessionStorage.getItem("generatedQuestions")
      const savedDetails = sessionStorage.getItem("paperDetails")

      if (savedQuestions) setQuestions(JSON.parse(savedQuestions))
      if (savedDetails) setPaperDetails(JSON.parse(savedDetails))
    } catch (err) {
      console.error("Error loading data:", err)
    }
  }, [])

  const handleDownloadPDF = async () => {
    setLoading("pdf")
    setError("")
    try {
      await downloadPDF(questions, paperDetails)
    } catch (err) {
      setError("Failed to download PDF")
    } finally {
      setLoading(null)
    }
  }

  const handleDownloadJSON = () => {
    const filename = `${paperDetails?.courseCode}_questions.json`
    downloadJSON(questions, filename)
  }

  const handleDownloadCSV = () => {
    const filename = `${paperDetails?.courseCode}_questions.csv`
    downloadCSV(questions, filename)
  }

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-dark">
      {/* Top App Bar */}
      <div className="flex items-center p-4">
        <Link href="/dashboard">
          <button className="text-white flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-800 transition-colors">
            <span className="text-xl">←</span>
          </button>
        </Link>
        <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-10">
          Generation Complete
        </h2>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 flex-col items-center px-4 pt-6 pb-8">
        {/* Success Icon */}
        <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/20">
          <span className="text-5xl">✅</span>
        </div>

        {/* Headline and Body Text */}
        <h1 className="text-white tracking-tight text-3xl font-bold leading-tight text-center">
          Paper Generated Successfully!
        </h1>
        <p className="text-slate-400 text-base font-normal leading-normal pt-2 text-center max-w-sm">
          Your MSBTE-compliant exam paper is ready for download.
        </p>

        {/* PDF Preview Thumbnail */}
        <div className="flex w-full max-w-xs flex-col items-center pt-8">
          <p className="mb-2 text-sm font-medium text-slate-400">Questions Generated</p>
          <div className="aspect-[2/3] w-full max-w-[200px] overflow-hidden rounded-lg border border-slate-700 bg-slate-800 shadow-md flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl mb-2">📄</div>
              <p className="text-white text-sm font-bold">{questions.length} Questions</p>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mt-4 bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-red-400 text-sm max-w-md w-full">
            {error}
          </div>
        )}

        {/* Spacer */}
        <div className="flex-grow"></div>

        {/* Action Buttons */}
        <div className="w-full max-w-md space-y-3 pt-10">
          <button
            onClick={handleDownloadPDF}
            disabled={loading === "pdf"}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 text-base font-bold text-white transition-colors hover:bg-blue-700 disabled:bg-blue-600/50"
          >
            <span className="text-lg">{loading === "pdf" ? "⏳" : "⬇️"}</span>
            {loading === "pdf" ? "Downloading..." : "Download PDF"}
          </button>
          <button
            onClick={handleDownloadJSON}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600/20 px-6 py-3 text-base font-semibold text-blue-400 transition-colors hover:bg-blue-600/30"
          >
            <span className="text-lg">📊</span>
            Download Question Bank (JSON)
          </button>
          <button
            onClick={handleDownloadCSV}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-transparent px-6 py-3 text-base font-semibold text-slate-300 transition-colors hover:bg-slate-800"
          >
            <span className="text-lg">📈</span>
            Download Question Bank (CSV)
          </button>
        </div>

        <div className="w-full max-w-md pt-4">
          <Link href="/create-paper">
            <button className="w-full rounded-xl px-6 py-3 text-base font-medium text-slate-400 transition-colors hover:bg-slate-800">
              Create Another Paper
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}
