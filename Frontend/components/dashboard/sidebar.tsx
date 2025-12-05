"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

interface SidebarProps {
  isOpen: boolean
  onToggle: () => void
}

export default function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const pathname = usePathname()

  const menuItems = [
    { href: "/wellness-dashboard", label: "Dashboard", icon: "📊" },
    { href: "/wellness-dashboard/insights", label: "Insights", icon: "💡" },
    { href: "/wellness-dashboard/history", label: "History", icon: "📈" },
    { href: "/wellness-dashboard/goals", label: "Goals", icon: "🎯" },
    { href: "/wellness-dashboard/settings", label: "Settings", icon: "⚙️" },
  ]

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/50 lg:hidden z-30" onClick={onToggle} />}

      {/* Sidebar */}
      <div
        className={`fixed lg:relative w-64 h-screen bg-slate-900 border-r border-slate-800 flex flex-col transition-transform duration-300 z-40 ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center">
              <span className="text-lg font-bold">W</span>
            </div>
            <h2 className="text-xl font-bold text-white">Wellness</h2>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link key={item.href} href={item.href}>
                <div
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive ? "bg-blue-600 text-white" : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </div>
              </Link>
            )
          })}
        </nav>

        {/* Footer Section */}
        <div className="p-4 border-t border-slate-800 space-y-4">
          <button className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
            Log Mood
          </button>
          <div className="px-4 py-3 bg-slate-800 rounded-lg">
            <p className="text-xs text-slate-400 mb-2">Pro Tip</p>
            <p className="text-sm text-slate-200">Check in daily for better insights and patterns!</p>
          </div>
        </div>
      </div>
    </>
  )
}
