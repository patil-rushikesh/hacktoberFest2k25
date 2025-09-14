"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-sm border-b border-white/10" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-12 h-12 bg-slate-800/90 border border-slate-600 rounded-lg flex items-center justify-center backdrop-blur-sm">
                <div className="text-white font-bold text-lg font-mono">HF</div>
              </div>
              {/* Pixelated effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-lg"></div>
            </div>
            <span className="text-2xl font-bold text-white">Hacktoberfest</span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#participation"
              className="text-white/90 hover:text-white transition-colors font-medium uppercase tracking-wide text-sm"
            >
              PARTICIPATION
            </a>
            <a
              href="#events"
              className="text-white/90 hover:text-white transition-colors font-medium uppercase tracking-wide text-sm"
            >
              EVENTS
            </a>
            <a
              href="#donate"
              className="text-white/90 hover:text-white transition-colors font-medium uppercase tracking-wide text-sm"
            >
              DONATE
            </a>
            <a
              href="#about"
              className="text-white/90 hover:text-white transition-colors font-medium uppercase tracking-wide text-sm"
            >
              ABOUT
            </a>
            <a
              href="#discord"
              className="text-white/90 hover:text-white transition-colors font-medium uppercase tracking-wide text-sm"
            >
              DISCORD
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-white/10 pt-4">
            <div className="flex flex-col gap-4">
              <a
                href="#participation"
                className="text-white/90 hover:text-white transition-colors font-medium uppercase tracking-wide text-sm"
              >
                PARTICIPATION
              </a>
              <a
                href="#events"
                className="text-white/90 hover:text-white transition-colors font-medium uppercase tracking-wide text-sm"
              >
                EVENTS
              </a>
              <a
                href="#donate"
                className="text-white/90 hover:text-white transition-colors font-medium uppercase tracking-wide text-sm"
              >
                DONATE
              </a>
              <a
                href="#about"
                className="text-white/90 hover:text-white transition-colors font-medium uppercase tracking-wide text-sm"
              >
                ABOUT
              </a>
              <a
                href="#discord"
                className="text-white/90 hover:text-white transition-colors font-medium uppercase tracking-wide text-sm"
              >
                DISCORD
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
