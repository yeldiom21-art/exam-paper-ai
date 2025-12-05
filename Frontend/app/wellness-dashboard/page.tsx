"use client"

import { useState } from "react"
import Sidebar from "@/components/dashboard/sidebar"
import MoodChart from "@/components/dashboard/mood-chart"
import AIChatWindow from "@/components/dashboard/ai-chat-window"
import StatsCard from "@/components/dashboard/stats-card"

export default function WellnessDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="flex h-screen bg-slate-950">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 hover:bg-slate-800 rounded-lg transition-colors"
            >
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <h1 className="text-2xl font-bold text-white">Wellness Dashboard</h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-slate-800 rounded-lg transition-colors">
              <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
            </button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center">
              <span className="text-sm font-bold text-white">AK</span>
            </div>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-auto">
          <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Stats and Mood */}
            <div className="lg:col-span-2 space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <StatsCard
                  title="Today's Mood"
                  value="Great"
                  icon="😊"
                  trend="+5%"
                  trendUp={true}
                  bgColor="from-emerald-500 to-cyan-500"
                />
                <StatsCard
                  title="Mood Streak"
                  value="7 Days"
                  icon="🔥"
                  trend="Consistent"
                  trendUp={true}
                  bgColor="from-orange-500 to-red-500"
                />
                <StatsCard
                  title="Check-ins"
                  value="24"
                  icon="✓"
                  trend="+3 this week"
                  trendUp={true}
                  bgColor="from-blue-500 to-purple-500"
                />
              </div>

              {/* Mood Chart */}
              <MoodChart />
            </div>

            {/* Right Column - AI Chat */}
            <div className="lg:col-span-1">
              <AIChatWindow />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
