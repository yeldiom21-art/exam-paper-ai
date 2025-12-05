"use client"

import type React from "react"

import { useState } from "react"

interface LoginPageProps {
  onLogin: (email: string, password: string) => void
  onBackToWelcome: () => void
}

export default function LoginPage({ onLogin, onBackToWelcome }: LoginPageProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onLogin(email, password)
  }

  return (
    <div className="relative flex h-screen w-full flex-col bg-background-dark">
      {/* Top App Bar */}
      <div className="flex items-center bg-background-dark/80 p-4 pb-2 backdrop-blur-sm border-b border-slate-800">
        <button
          onClick={onBackToWelcome}
          className="text-white flex size-10 shrink-0 items-center justify-center hover:bg-slate-800 rounded-full transition-colors"
        >
          <span className="text-xl">←</span>
        </button>
        <h1 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">Login</h1>
        <div className="size-10 shrink-0"></div>
      </div>

      {/* Main Content */}
      <main className="flex-1 px-4 pt-8 pb-8 flex flex-col justify-center">
        <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto w-full">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-colors"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 px-4 py-3 text-base font-bold text-white hover:bg-blue-700 transition-colors mt-6"
          >
            Sign In
          </button>
        </form>
      </main>
    </div>
  )
}
