"use client"

import { useState, useEffect } from "react"

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem("theme")
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    const shouldBeDark = saved === "dark" || (!saved && prefersDark)

    setIsDark(shouldBeDark)
    document.documentElement.classList.toggle("dark", shouldBeDark)
  }, [])

  const toggleTheme = () => {
    const newTheme = !isDark
    setIsDark(newTheme)
    localStorage.setItem("theme", newTheme ? "dark" : "light")
    document.documentElement.classList.toggle("dark", newTheme)
  }

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-8 right-8 w-12 h-12 rounded-full bg-neutral-200 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 transition-all duration-500 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-neutral-400 dark:focus:ring-neutral-600 group"
      aria-label="Toggle theme"
    >
      <div className="relative w-full h-full overflow-hidden rounded-full">
        <div
          className={`absolute inset-0 transition-transform duration-700 ease-in-out ${
            isDark ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-4 h-4 rounded-full bg-yellow-400 shadow-lg shadow-yellow-400/50" />
          </div>
        </div>
        <div
          className={`absolute inset-0 transition-transform duration-700 ease-in-out ${
            isDark ? "translate-y-full" : "translate-y-0"
          }`}
        >
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-4 h-4 rounded-full bg-slate-700 relative">
              <div className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-neutral-200 dark:bg-neutral-800" />
            </div>
          </div>
        </div>
      </div>
    </button>
  )
}
