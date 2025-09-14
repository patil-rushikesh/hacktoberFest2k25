"use client"

import { useState, useEffect } from "react"

export function HeroSection() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 18,
    minutes: 11,
    seconds: 12,
  })

  useEffect(() => {
    // Set target date to September 15, 2025 (registration opens)
    const targetDate = new Date("2025-09-15T00:00:00").getTime()

    const timer = setInterval(() => {
      const now = new Date().getTime()
      const difference = targetDate - now

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        })
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <section className="pt-32 pb-20 px-4 relative overflow-hidden min-h-screen flex items-center">
      <div className="absolute inset-0 dotted-bg"></div>

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <div className="text-[12rem] md:text-[20rem] lg:text-[25rem] font-black text-white/5 leading-none select-none">
          HACKTOBERFEST 2025
        </div>
      </div>

      <div className="container mx-auto text-center relative z-10">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-8 text-white text-balance leading-tight">
          A month-long celebration
          <br />
          of all things open source
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl text-white/80 mb-8 max-w-4xl mx-auto text-pretty">
          It's that time of year again. Hacktoberfest is nearly upon us!
          <br />
          Prepare your projects, brace yourself for action—registration opens September 15, 2025.
        </p>

        <div className="mb-12">
          <p className="text-white/90 text-lg mb-6 font-medium">Registration opens in...</p>

          {/* Progress bar */}
          <div className="progress-bar mb-8 max-w-2xl mx-auto">
            <div className="progress-fill" style={{ width: "65%" }}></div>
          </div>

          {/* Countdown timer with bracket styling */}
          <div className="bracket-container inline-block">
            <div className="flex items-center justify-center gap-4">
              <div className="countdown-digit">{timeLeft.days.toString().padStart(2, "0")}</div>
              <div className="text-white text-4xl font-bold">:</div>
              <div className="countdown-digit">{timeLeft.hours.toString().padStart(2, "0")}</div>
              <div className="text-white text-4xl font-bold">:</div>
              <div className="countdown-digit">{timeLeft.minutes.toString().padStart(2, "0")}</div>
              <div className="text-white text-4xl font-bold">:</div>
              <div className="countdown-digit">{timeLeft.seconds.toString().padStart(2, "0")}</div>
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <button className="bracket-button">SEE MORE</button>
        </div>
      </div>
    </section>
  )
}
