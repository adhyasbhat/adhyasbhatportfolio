"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import photo from "../public/adhya.png"
export default function About() {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="py-20 px-2 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
        <div
          ref={ref}
          className={`transform transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Section Title */}
          <div className="mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">About Me</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full" />
          </div>

          {/* Content Grid - Changed 'gap-12' to 'gap-16' for more space on MD screens and used 'items-center' to vertically center the content */}
          <div className="grid items-center">
            {/* Left - Text */}
            <div className="space-y-5">
              <p className="text-lg text-foreground/70 leading-relaxed">
                I'm Adhya S Bhat, a passionate full-stack developer based in Bangalore with a strong foundation in both
                frontend and backend technologies. I specialize in building scalable, responsive web applications that
                solve real-world problems with elegant solutions.
              </p>
              <p className="text-lg text-foreground/70 leading-relaxed">
                Currently working as a Software Engineer at LivNSense GreenOps, I develop and optimize React and Angular
                applications, implement secure authentication systems, design interactive data visualizations using
                amCharts 5 and D3.js, and collaborate with cross-functional teams in an Agile environment.
              </p>
              <p className="text-lg text-foreground/70 leading-relaxed">
                With 1.5+ years of professional experience across multiple roles, I've honed my skills in TypeScript,
                JavaScript, React, Angular, Node.js, and MongoDB. I'm passionate about clean code, performance
                optimization, and creating intuitive user experiences. I'm driven by continuous learning and love
                contributing to open-source projects.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-8">
                {[
                  { label: "Projects", value: "10+" },
                  { label: "Experience", value: "1.5y" },
                  { label: "Technologies", value: "20+" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="p-4 bg-muted rounded-lg hover:bg-accent/10 transition-colors duration-300 border border-border/50 hover:border-cyan-500/50"
                  >
                    <div className="text-2xl font-bold text-cyan-500">{stat.value}</div>
                    <div className="text-sm text-foreground/60">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}