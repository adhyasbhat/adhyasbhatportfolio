"use client"

import { useEffect, useRef, useState } from "react"
import { GraduationCap, Award } from "lucide-react"

export default function Education() {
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
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 relative">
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
              <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                Education & Certifications
              </span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full" />
          </div>

          {/* Education Cards */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Degree */}
            <div className="group p-8 rounded-2xl bg-muted/50 border border-border/50 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 transform hover:scale-105">
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
                  <GraduationCap className="text-cyan-500" size={28} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">Bachelor of Engineering</h3>
                  <p className="text-lg text-cyan-500 font-semibold">Information Science</p>
                </div>
              </div>
              <p className="text-foreground/70 mb-4">Sai Vidya Institute of Technology</p>
              <div className="space-y-2">
                <p className="text-sm text-foreground/60">
                  <span className="font-semibold">Duration:</span> 2019 – 2023
                </p>
                <p className="text-sm text-foreground/60">
                  <span className="font-semibold">CGPA:</span> 7.93 / 10
                </p>
              </div>
            </div>

            {/* Achievements */}
            <div className="group p-8 rounded-2xl bg-muted/50 border border-border/50 hover:border-blue-600/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-600/10 transform hover:scale-105">
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 rounded-lg bg-blue-600/10 border border-blue-600/20">
                  <Award className="text-blue-600" size={28} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">Key Achievements</h3>
                  <p className="text-lg text-cyan-500 font-semibold">Professional Growth</p>
                </div>
              </div>
              <ul className="space-y-3">
                <li className="flex gap-2 text-foreground/70">
                  <span className="text-blue-600 font-bold">✓</span>
                  <span>40% performance improvement through code optimization</span>
                </li>
                <li className="flex gap-2 text-foreground/70">
                  <span className="text-blue-600 font-bold">✓</span>
                  <span>Led development of multiple full-stack applications</span>
                </li>
                <li className="flex gap-2 text-foreground/70">
                  <span className="text-blue-600 font-bold">✓</span>
                  <span>Implemented secure authentication systems</span>
                </li>
                <li className="flex gap-2 text-foreground/70">
                  <span className="text-blue-600 font-bold">✓</span>
                  <span>Collaborated with cross-functional teams in Agile environment</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Projects Highlight */}
          <div className="mt-12 p-8 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300">
            <h3 className="text-2xl font-bold text-foreground mb-6">Notable Projects</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: "HRMS Portal",
                  desc: "Responsive HR portal with attendance, leave, timesheet, and reimbursement modules",
                  tech: "React, TailwindCSS, Ant Design, Recharts, Zod",
                },
                {
                  title: "Speak-up Chat Application",
                  desc: "Real-time chat application with bidirectional communication and optimized concurrency",
                  tech: "Node.js, Express, MongoDB, Socket.io",
                },
              ].map((project) => (
                <div
                  key={project.title}
                  className="p-4 bg-background/50 rounded-lg border border-border/50 hover:border-cyan-500/50 transition-colors duration-300"
                >
                  <h4 className="font-bold text-foreground mb-2">{project.title}</h4>
                  <p className="text-sm text-foreground/70 mb-3">{project.desc}</p>
                  <p className="text-xs text-cyan-500 font-semibold">{project.tech}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
