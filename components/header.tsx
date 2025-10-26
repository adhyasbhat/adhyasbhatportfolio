"use client"

import { Moon, Sun, Download } from "lucide-react"
import { useEffect, useState } from "react"
import logo from "../public/Logo.png"
interface HeaderProps {
  isDark: boolean
  toggleTheme: () => void
  downloadResume: () => void
}

export default function Header({ isDark, toggleTheme, downloadResume }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-background/80 backdrop-blur-md border-b border-border/50" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 group cursor-pointer">
          <img src={logo.src} alt="Logo" className="h-8 w-8 object-contain" />
          <span className="font-bold text-lg hidden sm:inline bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
            Adhya
          </span>
        </div>

        {/* Navigation & Actions */}
        <div className="flex items-center gap-4">
          <nav className="hidden md:flex gap-8">
            {["About", "Skills", "Experience", "Certificates", "Education"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors duration-300 relative group"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-500 to-blue-600 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {/* Download Resume Button */}
            <button
              onClick={downloadResume}
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105"
            >
              <Download size={18} />
              <span className="hidden sm:inline">Resume</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors duration-300 transform hover:scale-110"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
