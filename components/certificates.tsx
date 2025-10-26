"use client"

import { useEffect, useRef, useState } from "react"
import { ExternalLink } from "lucide-react"

interface Certificate {
  title: string
  issuer: string
  date: string
  link?: string
}

export default function Certificates() {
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

  const certificates: Certificate[] = [
    {
      title: "Basic React",
      issuer: "Meta - Coursera",
      date: "2024",
      link: "https://coursera.org/share/a5a20413a29d9c80252b0fa9bd4391bf",
    },
    {
      title: "HTML and CSS in Depth",
      issuer: "Meta - Coursera",
      date: "2024",
      link: "https://www.coursera.org/account/accomplishments/records/XU7B8ULMXNQE",
    },
    {
      title: "Version Control",
      issuer: "Meta - Coursera",
      date: "2024",
      link: "https://www.coursera.org/account/accomplishments/records/FA7NFR2TPZ9A",
    },
    {
      title: "Javascript",
      issuer: "HackerRank",
      date: "2023",
      link: "https://www.hackerrank.com/certificates/b6336e970c9f",
    },
  ]

  return (
    <section id="certificates" className="py-20 px-4 sm:px-6 lg:px-8 relative">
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
                Certificates
              </span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full" />
          </div>

          {/* Certificates Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {certificates.map((cert, index) => (
              <div
                key={index}
                className={`group relative p-6 bg-muted/50 border border-border/50 rounded-xl hover:border-cyan-500/50 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/10 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{
                  transitionDelay: `${index * 100}ms`,
                }}
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-600/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-foreground mb-1 group-hover:text-cyan-500 transition-colors duration-300">
                        {cert.title}
                      </h3>
                      <p className="text-sm text-foreground/60">{cert.issuer}</p>
                    </div>
                    {cert.link && cert.link !== "#" && (
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-4 p-2 bg-cyan-500/10 rounded-lg hover:bg-cyan-500/20 transition-colors duration-300"
                      >
                        <ExternalLink size={18} className="text-cyan-500" />
                      </a>
                    )}
                  </div>
                  <p className="text-xs text-foreground/50 font-medium">{cert.date}</p>
                </div>

                {/* Hover Border Animation */}
                <div className="absolute inset-0 rounded-xl border border-cyan-500/0 group-hover:border-cyan-500/50 transition-all duration-300" />
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
