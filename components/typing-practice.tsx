"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"

const sampleTexts = [
  "The quick brown fox jumps over the lazy dog. This pangram contains every letter of the alphabet and is perfect for typing practice.",
  "In a hole in the ground there lived a hobbit. Not a nasty, dirty, wet hole filled with the ends of worms and an oozy smell.",
  "It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness.",
  "To be or not to be, that is the question. Whether 'tis nobler in the mind to suffer the slings and arrows of outrageous fortune.",
  "All happy families are alike; each unhappy family is unhappy in its own way. Everything was in confusion in the Oblonskys' house.",
]

export default function TypingPractice() {
  const [currentText, setCurrentText] = useState(sampleTexts[0])
  const [userInput, setUserInput] = useState("")
  const [startTime, setStartTime] = useState<number | null>(null)
  const [isActive, setIsActive] = useState(false)
  const [wpm, setWpm] = useState(0)
  const [accuracy, setAccuracy] = useState(100)
  const [currentIndex, setCurrentIndex] = useState(0)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const resetTest = () => {
    setUserInput("")
    setStartTime(null)
    setIsActive(false)
    setWpm(0)
    setAccuracy(100)
    setCurrentIndex(0)
    setCurrentText(sampleTexts[Math.floor(Math.random() * sampleTexts.length)])
    inputRef.current?.focus()
  }

  const calculateStats = () => {
    if (!startTime || userInput.length === 0) return

    const timeElapsed = (Date.now() - startTime) / 1000 / 60
    const wordsTyped = userInput.length / 5
    const currentWpm = Math.round(wordsTyped / timeElapsed) || 0

    let correctChars = 0
    for (let i = 0; i < userInput.length; i++) {
      if (userInput[i] === currentText[i]) {
        correctChars++
      }
    }
    const currentAccuracy = userInput.length > 0 ? Math.round((correctChars / userInput.length) * 100) : 100

    setWpm(currentWpm)
    setAccuracy(currentAccuracy)
  }

  useEffect(() => {
    calculateStats()
  }, [userInput, startTime])

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value

    if (!isActive && value.length > 0) {
      setStartTime(Date.now())
      setIsActive(true)
    }

    if (value.length <= currentText.length) {
      setUserInput(value)
      setCurrentIndex(value.length)
    }

    if (value === currentText) {
      setIsActive(false)
    }
  }

  const renderText = () => {
    return currentText.split("").map((char, index) => {
      let className = "transition-all duration-200 ease-out "

      if (index < userInput.length) {
        if (userInput[index] === char) {
          className += "text-[var(--color-correct)] transform scale-105"
        } else {
          className += "text-[var(--color-error)] bg-[var(--color-error)] bg-opacity-10 rounded-sm px-0.5 animate-pulse"
        }
      } else if (index === currentIndex) {
        className += "border-b-2 border-[var(--color-charcoal)] animate-pulse"
      } else {
        className += "text-[var(--color-ash)]"
      }

      return (
        <span key={index} className={className}>
          {char}
        </span>
      )
    })
  }

  const progress = (userInput.length / currentText.length) * 100

  return (
    <div className="space-y-16">
      <div className="flex justify-center gap-20">
        <div className="text-center group">
          <div className="text-5xl font-mono font-normal text-[var(--color-charcoal)] mb-3 transition-all duration-300 group-hover:scale-110 group-hover:text-[var(--color-steel)]">
            {wpm}
          </div>
          <div className="text-xs font-mono text-[var(--color-concrete)] uppercase tracking-[0.3em] transition-colors duration-300">
            wpm
          </div>
        </div>

        <div className="text-center group">
          <div className="text-5xl font-mono font-normal text-[var(--color-charcoal)] mb-3 transition-all duration-300 group-hover:scale-110 group-hover:text-[var(--color-steel)]">
            {accuracy}%
          </div>
          <div className="text-xs font-mono text-[var(--color-concrete)] uppercase tracking-[0.3em] transition-colors duration-300">
            acc
          </div>
        </div>
      </div>

      <div className="w-full h-0.5 bg-[var(--border-color)] relative rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[var(--color-charcoal)] to-[var(--color-steel)] transition-all duration-700 ease-out rounded-full shadow-lg"
          style={{ width: `${progress}%` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
      </div>

      <div className="py-16">
        <div className="font-mono text-xl leading-loose tracking-wide text-justify selection:bg-[var(--color-charcoal)] selection:text-[var(--bg-primary)]">
          {renderText()}
        </div>
      </div>

      <div className="border-t border-[var(--border-color)] pt-10 relative">
        <textarea
          ref={inputRef}
          value={userInput}
          onChange={handleInputChange}
          placeholder="start typing..."
          className="w-full h-24 font-mono text-xl bg-transparent border-0 outline-none resize-none text-[var(--color-charcoal)] placeholder:text-[var(--color-smoke)] leading-loose tracking-wide transition-all duration-300 focus:placeholder:text-[var(--color-ash)] focus:scale-[1.02] transform-gpu"
          disabled={userInput === currentText}
        />
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[var(--color-concrete)] to-transparent opacity-0 transition-opacity duration-300 focus-within:opacity-100" />
      </div>

      <div className="flex justify-center pt-10">
        <button
          onClick={resetTest}
          className="group px-8 py-3 font-mono text-sm text-[var(--color-concrete)] hover:text-[var(--color-charcoal)] transition-all duration-500 focus:outline-none uppercase tracking-[0.2em] relative overflow-hidden rounded-lg hover:bg-[var(--border-color)] hover:scale-105 transform-gpu"
        >
          <span className="relative z-10">reset</span>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[var(--color-smoke)]/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
        </button>
      </div>

      {userInput === currentText && (
        <div className="text-center py-12 border-t border-[var(--border-color)] animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="text-2xl font-mono text-[var(--color-charcoal)] mb-4 uppercase tracking-[0.2em] animate-pulse">
            completed
          </div>
          <div className="text-[var(--color-concrete)] font-mono text-base tracking-wide">
            {wpm} wpm • {accuracy}% accuracy
          </div>
          <div className="mt-6 flex justify-center">
            <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[var(--color-correct)] to-transparent animate-pulse" />
          </div>
        </div>
      )}
    </div>
  )
}
