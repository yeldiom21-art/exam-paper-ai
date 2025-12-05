"use client"

import BottomNavigation from "@/components/layout/bottom-navigation"

export default function QuestionBankPage() {
  const banks = [
    { id: 1, name: "DBMS Fundamentals", questions: 45, lastUpdated: "Dec 1, 2024" },
    { id: 2, name: "Web Development", questions: 38, lastUpdated: "Nov 25, 2024" },
    { id: 3, name: "Algorithms", questions: 52, lastUpdated: "Nov 20, 2024" },
  ]

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-dark">
      <div className="sticky top-0 z-10 flex items-center bg-background-dark/80 p-4 pb-2 backdrop-blur-sm justify-between border-b border-slate-800">
        <h2 className="flex-1 text-lg font-bold leading-tight text-white">Question Banks</h2>
      </div>
      <div className="flex-grow pb-24 px-4 pt-4">
        <div className="space-y-3">
          {banks.map((bank) => (
            <div
              key={bank.id}
              className="rounded-lg bg-slate-900/30 p-4 border border-slate-800/50 hover:bg-slate-900/50 transition-colors cursor-pointer"
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-sm font-medium text-white">{bank.name}</h3>
                <span className="text-xs bg-cyan-900/50 text-cyan-300 px-2 py-1 rounded">
                  {bank.questions} Questions
                </span>
              </div>
              <p className="text-xs text-slate-500">Last updated: {bank.lastUpdated}</p>
            </div>
          ))}
        </div>
      </div>
      <BottomNavigation />
    </div>
  )
}
