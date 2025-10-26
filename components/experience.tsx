"use client"

import { useEffect, useRef, useState } from "react"
import { Calendar } from "lucide-react"

const experiences = [
  {
    title: "Software Engineer",
    company: "LivNSense GreenOps Pvt. Ltd",
    location: "Bangalore, India",
    period: "Aug 2024 – Present",
    highlights: [
      "Developed and optimized responsive React (v18) and Angular 14+ applications",
      "Implemented JWT authentication and role-based access control (RBAC)",
      "Designed interactive data visualizations using amCharts 5 and D3.js",
      "Refactored legacy codebases and improved load time by 40%",
      "Integrated and optimized RESTful APIs with Axios interceptors",
    ],
  },
  {
    title: "Junior Software Engineer",
    company: "Center for Smart Governance",
    location: "Bangalore, India",
    period: "April 2024 – Aug 2024",
    highlights: [
      "Engineered backend for CSG Examination Portal using Node.js, Express.js, MongoDB",
      "Implemented JWT authentication and role-based access",
      "Enhanced frontend performance with responsive, accessible UI/UX layouts",
    ],
  },
  {
    title: "Conversational AI Intern",
    company: "Avaamo.ai",
    location: "Bangalore, India",
    period: "Oct 2023 – Feb 2024",
    highlights: [
      "Architected backend for AI-powered chatbot using Node.js, Express.js, MongoDB",
      "Conducted comprehensive manual and integration testing using Postman",
      "Ensured seamless frontend collaboration via Figma",
    ],
  },
  {
    title: "UI Developer Intern",
    company: "Samsung Electro Mechanics",
    location: "Bangalore, India",
    period: "Feb 2023 – July 2023",
    highlights: [
      "Built responsive UIs using Angular, JSP, JavaScript (ES6+), CSS3, AJAX",
      "Delivered scalable frontend solutions with cross-functional teams",
      "Streamlined development using Git, Bitbucket, Jira, TypeScript",
    ],
  },
]

export default function Experience() {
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
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 relative">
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
                Professional Experience
              </span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full" />
          </div>

          {/* Timeline */}
          <div className="space-y-8">
            {experiences.map((exp, idx) => (
              <div
                key={exp.title}
                className={`group transform transition-all duration-500 delay-${idx * 100} ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
              >
                <div className="p-8 rounded-2xl bg-muted/50 border border-border/50 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-foreground mb-2">{exp.title}</h3>
                      <p className="text-lg text-cyan-500 font-semibold">{exp.company}</p>
                      <p className="text-sm text-foreground/60">{exp.location}</p>
                    </div>
                    <div className="flex items-center gap-2 text-foreground/60 text-sm">
                      <Calendar size={16} />
                      {exp.period}
                    </div>
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-3 mt-6">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="flex gap-3 text-foreground/70">
                        <span className="text-cyan-500 font-bold mt-1">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
