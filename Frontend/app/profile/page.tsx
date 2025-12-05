"use client"

import BottomNavigation from "@/components/layout/bottom-navigation"

export default function ProfilePage() {
  const userStats = {
    name: "Dr. John Smith",
    institution: "ABC Polytechnic",
    role: "Senior Lecturer",
    department: "Computer Science",
    papers: 12,
    questionBanks: 8,
    totalQuestions: 234,
  }

  const recentPapers = [
    { id: 1, title: "Database Management Systems - 70 Marks", date: "Dec 2, 2024", marks: 70 },
    { id: 2, title: "Web Technologies - 30 Marks", date: "Nov 28, 2024", marks: 30 },
    { id: 3, title: "Data Structures - 70 Marks", date: "Nov 15, 2024", marks: 70 },
  ]

  const questionBanks = [
    { id: 1, name: "DBMS Fundamentals", questions: 45 },
    { id: 2, name: "Web Development", questions: 38 },
    { id: 3, name: "Algorithms", questions: 52 },
  ]

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-dark">
      <div className="sticky top-0 z-10 flex items-center bg-background-dark/80 p-4 pb-2 backdrop-blur-sm justify-between border-b border-slate-800">
        <h2 className="flex-1 text-lg font-bold leading-tight text-white">Profile</h2>
      </div>

      <div className="flex-grow pb-24 px-4 pt-4">
        {/* Professional Information */}
        <div className="mb-6 rounded-lg bg-slate-900/50 p-4 border border-slate-800">
          <h3 className="text-sm font-semibold text-slate-400 mb-3">Professional Information</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-400">Name:</span>
              <span className="text-white font-medium">{userStats.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Institution:</span>
              <span className="text-white font-medium">{userStats.institution}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Role:</span>
              <span className="text-white font-medium">{userStats.role}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Department:</span>
              <span className="text-white font-medium">{userStats.department}</span>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="mb-6 grid grid-cols-3 gap-3">
          <div className="rounded-lg bg-blue-900/30 p-3 border border-blue-800/50 text-center">
            <p className="text-2xl font-bold text-blue-400">{userStats.papers}</p>
            <p className="text-xs text-slate-400">Papers</p>
          </div>
          <div className="rounded-lg bg-cyan-900/30 p-3 border border-cyan-800/50 text-center">
            <p className="text-2xl font-bold text-cyan-400">{userStats.questionBanks}</p>
            <p className="text-xs text-slate-400">Banks</p>
          </div>
          <div className="rounded-lg bg-purple-900/30 p-3 border border-purple-800/50 text-center">
            <p className="text-2xl font-bold text-purple-400">{userStats.totalQuestions}</p>
            <p className="text-xs text-slate-400">Questions</p>
          </div>
        </div>

        {/* Recent Question Papers */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-white mb-3">Recent Question Papers</h3>
          <div className="space-y-2">
            {recentPapers.map((paper) => (
              <div
                key={paper.id}
                className="flex items-center justify-between rounded-lg bg-slate-900/30 p-3 border border-slate-800/50 hover:bg-slate-900/50 transition-colors"
              >
                <div className="flex-1">
                  <p className="text-sm font-medium text-white">{paper.title}</p>
                  <p className="text-xs text-slate-500">{paper.date}</p>
                </div>
                <span className="text-xs bg-blue-900/50 text-blue-300 px-2 py-1 rounded">{paper.marks} Marks</span>
              </div>
            ))}
          </div>
        </div>

        {/* Question Banks */}
        <div>
          <h3 className="text-sm font-semibold text-white mb-3">Question Banks</h3>
          <div className="space-y-2">
            {questionBanks.map((bank) => (
              <div
                key={bank.id}
                className="flex items-center justify-between rounded-lg bg-slate-900/30 p-3 border border-slate-800/50 hover:bg-slate-900/50 transition-colors"
              >
                <p className="text-sm font-medium text-white">{bank.name}</p>
                <span className="text-xs bg-cyan-900/50 text-cyan-300 px-2 py-1 rounded">{bank.questions} Q's</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <BottomNavigation />
    </div>
  )
}
