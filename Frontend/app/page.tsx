"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import WelcomePage from "@/components/pages/welcome-page"
import LoginPage from "@/components/pages/login-page"

export default function Page() {
  const router = useRouter()
  const [currentPage, setCurrentPage] = useState<"welcome" | "login">("welcome")
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const handleGetStarted = () => {
    setCurrentPage("login")
  }

  const handleAlreadyHaveAccount = () => {
    setCurrentPage("login")
  }

  const handleLogin = (email: string, password: string) => {
    // Mock authentication
    setIsAuthenticated(true)
    router.push("/dashboard")
  }

  if (isAuthenticated) {
    router.push("/dashboard")
  }

  return (
    <>
      {currentPage === "welcome" && <WelcomePage onGetStarted={handleGetStarted} onLogin={handleAlreadyHaveAccount} />}
      {currentPage === "login" && <LoginPage onLogin={handleLogin} onBackToWelcome={() => setCurrentPage("welcome")} />}
    </>
  )
}
