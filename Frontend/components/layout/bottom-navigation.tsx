"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

interface NavItem {
  href: string
  label: string
  icon: string
}

const navItems: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: "📊" },
  { href: "/papers", label: "Question Paper", icon: "📄" },
  { href: "/banks", label: "Question Bank", icon: "🏦" },
  { href: "/profile", label: "Profile", icon: "👤" },
]

export default function BottomNavigation() {
  const pathname = usePathname()

  return (
    <div className="fixed bottom-0 left-0 right-0 z-10 border-t border-gray-700/50 bg-background-dark/80 backdrop-blur-sm">
      <div className="flex h-20 items-center justify-around px-2">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center gap-1 p-2 text-xs font-medium transition-colors ${
              pathname === item.href ? "text-blue-500" : "text-slate-400 hover:text-slate-300"
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
