"use client"

interface WelcomePageProps {
  onGetStarted: () => void
  onLogin: () => void
}

export default function WelcomePage({ onGetStarted, onLogin }: WelcomePageProps) {
  return (
    <div className="relative flex h-screen w-full flex-col bg-gradient-to-b from-slate-900 via-slate-900 to-blue-950 dark:from-background-dark dark:via-background-dark dark:to-background-dark">
      <div className="flex flex-col items-center justify-between flex-1 p-4">
        {/* Top Section with Illustration */}
        <div className="flex flex-col items-center justify-center w-full flex-1 pt-8">
          <div className="flex flex-col items-center justify-center w-full max-w-xs text-center">
            <div className="w-full h-64 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center mb-8">
              <div className="text-6xl">📚</div>
            </div>
          </div>
        </div>

        {/* Middle Section with Text */}
        <div className="flex flex-col items-center justify-center w-full">
          <h1 className="text-white tracking-tight text-3xl md:text-4xl font-bold leading-tight px-4 text-center pb-3">
            Effortless Exam Paper Generation
          </h1>
          <p className="text-slate-300 text-base font-normal leading-normal pb-3 pt-1 px-4 text-center max-w-md">
            Create compliant, high-quality MSBTE exam papers in minutes using the power of AI. Save time and reduce
            manual effort.
          </p>
          <div className="flex w-full flex-row items-center justify-center gap-3 py-8">
            <div className="h-2 w-2 rounded-full bg-blue-500"></div>
            <div className="h-2 w-2 rounded-full bg-slate-600"></div>
            <div className="h-2 w-2 rounded-full bg-slate-600"></div>
          </div>
        </div>

        {/* Bottom Section with Buttons */}
        <div className="flex flex-col items-center justify-end w-full pt-8 pb-8 gap-3">
          <div className="flex px-4 w-full max-w-md">
            <button
              onClick={onGetStarted}
              className="flex min-w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-blue-600 text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-blue-700 transition-colors"
            >
              <span className="truncate">Get Started</span>
            </button>
          </div>
          <div className="flex px-4 w-full max-w-md">
            <button
              onClick={onLogin}
              className="flex min-w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-transparent text-blue-400 text-base font-bold leading-normal tracking-[0.015em] ring-1 ring-inset ring-blue-400/30 hover:bg-blue-500/10 transition-colors"
            >
              <span className="truncate">Already have an account? Login</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
