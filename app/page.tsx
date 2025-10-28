"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import Hero from "@/components/hero"
import About from "@/components/about"
import Skills from "@/components/skills"
import Experience from "@/components/experience"
import Certificates from "@/components/certificates"
import Education from "@/components/education"
import Footer from "@/components/footer"

export default function Home() {
  const [isDark, setIsDark] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const savedTheme = localStorage.getItem("theme")
    if (savedTheme === "dark" || (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      setIsDark(true)
      document.documentElement.classList.add("dark")
    }
  }, [])

  const toggleTheme = () => {
    setIsDark(!isDark)
    if (!isDark) {
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme", "dark")
    } else {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }
  }

  // MODIFIED: This function now links directly to the PDF file 
  // saved in the 'public' directory.
  const downloadResume = () => {
    window.open("/Adhya_S_Bhat_resume.pdf", "_blank")
    // 1. Create a temporary anchor element
    const element = document.createElement("a")

    // 2. Set the 'href' to the path of the PDF in the 'public' folder
    // The path should be exactly as the file is named in 'public'
    element.setAttribute("href", "/Adhya_S_Bhat_resume.pdf")

    // 3. The 'download' attribute forces the browser to download the file 
    // instead of just navigating to it.
    element.setAttribute("download", "Adhya_S_Bhat_resume.pdf")
    
    // 4. Trigger the click programmatically
    element.style.display = "none"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  if (!mounted) return null

  return (
    <div className={isDark ? "dark" : ""}>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/95 transition-colors duration-500">
        {/* Fixed Header */}
        <Header isDark={isDark} toggleTheme={toggleTheme} downloadResume={downloadResume} />

        {/* Main Content */}
        <main className="relative">
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Certificates />
          <Education />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  )
}