"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

interface Question {
  id: string
  text: string
  marks: number
  co: string
  bloomLevel: string
}

export default function ReviewPaperPage() {
  const router = useRouter()
  const [expandedId, setExpandedId] = useState<string | null>("Q1")
  const [questions, setQuestions] = useState<Question[]>([])
  const [paperDetails, setPaperDetails] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    try {
      const savedQuestions = sessionStorage.getItem("generatedQuestions")
      const savedDetails = sessionStorage.getItem("paperDetails")

      if (savedQuestions) {
        setQuestions(JSON.parse(savedQuestions))
      }
      if (savedDetails) {
        setPaperDetails(JSON.parse(savedDetails))
      }
    } catch (error) {
      console.error("Error loading questions:", error)
    } finally {
      setLoading(false)
    }
  }, [])

  const totalMarks = questions.reduce((sum, q) => sum + q.marks, 0)

  const handleApprove = () => {
    router.push("/generation-complete")
  }

  if (loading) {
    return (
      <div className="relative flex h-screen w-full flex-col bg-background-dark items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">⏳</div>
          <p className="text-white">Loading questions...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-dark">
      {/* Top App Bar */}
      <div className="sticky top-0 z-10 flex items-center bg-background-dark/80 p-4 pb-3 backdrop-blur-sm border-b border-slate-800">
        <Link href="/dashboard">
          <button className="text-white flex size-10 shrink-0 items-center justify-center hover:bg-slate-800 rounded-full transition-colors">
            <span className="text-xl">←</span>
          </button>
        </Link>
        <h1 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
          Review Question Paper
        </h1>
        <div className="size-10 shrink-0"></div>
      </div>

      {/* Main Content */}
      <main className="flex-1 px-4 pb-40">
        {/* Paper Info Header */}
        <div className="mb-4 flex items-center justify-between rounded-lg bg-slate-800/50 p-3">
          <div>
            <p className="text-xs font-medium text-slate-400">Total Marks</p>
            <p className="text-lg font-bold text-white">
              {totalMarks} / {totalMarks}
            </p>
          </div>
          <button className="flex min-w-[84px] cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-lg h-10 px-4 bg-blue-600/10 text-blue-400 text-sm font-bold leading-normal tracking-[0.015em] hover:bg-blue-600/20 transition-colors">
            <span className="text-lg">🔄</span>
            <span className="truncate">Re-generate</span>
          </button>
        </div>

        {/* Accordions for Questions */}
        <div className="flex flex-col gap-3">
          {questions.map((question) => (
            <details
              key={question.id}
              open={expandedId === question.id}
              onToggle={(e) => setExpandedId(e.currentTarget.open ? question.id : null)}
              className="flex flex-col rounded-xl border border-slate-700 bg-slate-900/50 px-4 py-2 group"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-2">
                <div className="flex-1">
                  <p className="text-white text-sm font-medium leading-normal">{question.text}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="inline-block rounded-full bg-blue-600/20 px-2 py-0.5 text-xs font-semibold text-blue-400">
                      {question.marks} Marks
                    </span>
                    <span className="inline-block rounded-full bg-emerald-500/20 px-2 py-0.5 text-xs font-semibold text-emerald-400">
                      {question.co}
                    </span>
                  </div>
                </div>
                <span
                  className={`text-slate-400 group-open:rotate-180 transition-transform text-lg ${expandedId === question.id ? "rotate-180" : ""}`}
                >
                  ▼
                </span>
              </summary>
              <div className="border-t border-slate-700 pt-3 mt-3">
                <p className="text-slate-400 text-sm font-normal leading-normal pb-3">
                  Bloom's Level: {question.bloomLevel}
                </p>
                <div className="flex items-center gap-2">
                  <button className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-amber-500/10 h-9 px-3 text-sm font-medium text-amber-500 hover:bg-amber-500/20 transition-colors">
                    <span className="text-lg">✏️</span>
                    Edit
                  </button>
                  <button className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-500/10 h-9 px-3 text-sm font-medium text-red-500 hover:bg-red-500/20 transition-colors">
                    <span className="text-lg">🗑️</span>
                    Remove
                  </button>
                </div>
              </div>
            </details>
          ))}
        </div>
      </main>

      {/* FAB for Adding Questions */}
      <div className="fixed bottom-28 right-4 z-10">
        <button className="flex h-14 w-14 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-700 transition-colors">
          <span className="text-2xl">➕</span>
        </button>
      </div>

      {/* Sticky Footer Action Bar */}
      <footer className="fixed bottom-0 left-0 right-0 w-full bg-background-dark p-4 border-t border-slate-800">
        <button
          onClick={handleApprove}
          className="flex w-full min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-blue-600 text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-blue-700 transition-colors"
        >
          <span className="truncate">Approve & Download</span>
        </button>
      </footer>
    </div>
  )
}
