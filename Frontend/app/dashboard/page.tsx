"use client"

import Link from "next/link"
import BottomNavigation from "@/components/layout/bottom-navigation"
import { useState } from "react"

interface RecentPaper {
  id: string
  title: string
  code: string
  status: "draft" | "finalized"
  modifiedDate: string
}

interface QuestionBank {
  id: string
  name: string
  icon: string
  count: number
}

const recentPapers: RecentPaper[] = [
  { id: "1", title: "Summer 2024 - Final Exam", code: "ETI-22442", status: "draft", modifiedDate: "2d ago" },
  { id: "2", title: "Winter 2023 - Mock Test", code: "MAN-22509", status: "finalized", modifiedDate: "1w ago" },
  { id: "3", title: "Summer 2024 - Mid-Term", code: "CSS-22516", status: "draft", modifiedDate: "3d ago" },
]

const questionBanks: QuestionBank[] = [
  { id: "1", name: "Computer Science", icon: "💻", count: 124 },
  { id: "2", name: "Electronics", icon: "⚡", count: 88 },
  { id: "3", name: "Mechanical Eng.", icon: "⚙️", count: 150 },
  { id: "4", name: "Civil Eng.", icon: "🏗️", count: 95 },
]

export default function DashboardPage() {
  const [notifications, setNotifications] = useState(0)

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-dark">
      {/* Top App Bar */}
      <div className="sticky top-0 z-10 flex items-center bg-background-dark/80 p-4 pb-2 backdrop-blur-sm justify-between border-b border-slate-800">
        <div className="flex size-12 shrink-0 items-center">
          <div className="aspect-square size-10 rounded-full bg-blue-500/30 flex items-center justify-center text-lg">
            👤
          </div>
        </div>
        <h2 className="flex-1 text-lg font-bold leading-tight tracking-[-0.015em] text-white ml-3">Dashboard</h2>
        <button className="flex h-12 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-transparent text-slate-300 hover:text-white relative">
          <span className="text-2xl">🔔</span>
          {notifications > 0 && <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>}
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-grow pb-24">
        {/* Create New Paper Button */}
        <div className="flex px-4 py-3">
          <Link href="/create-paper">
            <button className="flex min-w-full max-w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-5 flex-1 bg-blue-600 text-white gap-2 pl-5 text-base font-bold leading-normal tracking-[0.015em] shadow-md shadow-blue-600/30 hover:bg-blue-700 transition-colors w-full">
              <span className="text-lg">➕</span>
              <span className="truncate">Create New Paper</span>
            </button>
          </Link>
        </div>

        {/* Recent Papers Section */}
        <h3 className="px-4 pb-2 pt-4 text-lg font-bold leading-tight tracking-[-0.015em] text-white">Recent Papers</h3>
        <div className="flex overflow-x-auto [-ms-scrollbar-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex flex-nowrap items-stretch gap-3 px-4 py-2 pb-4">
            {recentPapers.map((paper) => (
              <div
                key={paper.id}
                className="flex h-full w-64 shrink-0 flex-col gap-3 rounded-xl bg-slate-900 p-4 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex flex-col">
                    <p className="text-base font-medium leading-normal text-white">{paper.title}</p>
                    <p className="text-sm font-normal leading-normal text-slate-400">{paper.code}</p>
                  </div>
                  <button className="text-slate-400 hover:text-white transition-colors">⋮</button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">Modified: {paper.modifiedDate}</span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      paper.status === "draft" ? "bg-amber-500/20 text-amber-400" : "bg-emerald-500/20 text-emerald-400"
                    }`}
                  >
                    {paper.status === "draft" ? "Draft" : "Finalized"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Question Banks Section */}
        <div className="flex items-center justify-between px-4 pb-2 pt-4">
          <h3 className="text-lg font-bold leading-tight tracking-[-0.015em] text-white">Your Question Banks</h3>
          <Link href="/banks" className="text-sm font-medium text-blue-400 hover:text-blue-300">
            View All
          </Link>
        </div>
        <div className="flex overflow-x-auto [-ms-scrollbar-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex flex-nowrap items-stretch gap-3 px-4 py-2 pb-4">
            {questionBanks.map((bank) => (
              <div
                key={bank.id}
                className="flex h-full w-40 shrink-0 flex-col items-center justify-center gap-3 rounded-xl bg-slate-900 p-4 text-center shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex size-12 items-center justify-center rounded-full bg-blue-500/20 text-2xl">
                  {bank.icon}
                </div>
                <div>
                  <p className="text-base font-medium leading-normal text-white">{bank.name}</p>
                  <p className="text-sm font-normal leading-normal text-slate-400">{bank.count} Questions</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <BottomNavigation />
    </div>
  )
}
