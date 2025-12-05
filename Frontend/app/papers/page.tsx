"use client"

import BottomNavigation from "@/components/layout/bottom-navigation"

export default function QuestionPaperPage() {
  const papers = [
    { id: 1, title: "Database Management Systems - 70 Marks", date: "Dec 2, 2024", subject: "DBMS" },
    { id: 2, title: "Web Technologies - 30 Marks", date: "Nov 28, 2024", subject: "Web Dev" },
    { id: 3, title: "Data Structures - 70 Marks", date: "Nov 15, 2024", subject: "DSA" },
  ]

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-dark">
      <div className="sticky top-0 z-10 flex items-center bg-background-dark/80 p-4 pb-2 backdrop-blur-sm justify-between border-b border-slate-800">
        <h2 className="flex-1 text-lg font-bold leading-tight text-white">Question Papers</h2>
      </div>
      <div className="flex-grow pb-24 px-4 pt-4">
        <div className="space-y-3">
          {papers.map((paper) => (
            <div
              key={paper.id}
              className="rounded-lg bg-slate-900/30 p-4 border border-slate-800/50 hover:bg-slate-900/50 transition-colors cursor-pointer"
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-sm font-medium text-white">{paper.title}</h3>
                <span className="text-xs bg-blue-900/50 text-blue-300 px-2 py-1 rounded">{paper.subject}</span>
              </div>
              <p className="text-xs text-slate-500">{paper.date}</p>
            </div>
          ))}
        </div>
      </div>
      <BottomNavigation />
    </div>
  )
}
