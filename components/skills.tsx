"use client"

import { useEffect, useRef, useState } from "react"

const skillCategories = [
  {
    title: "Languages & Styling",
    skills: ["TypeScript", "JavaScript", "HTML", "CSS", "SCSS", "Python"],
    color: "from-cyan-500 to-blue-600",
  },
  {
    title: "Frameworks & Libraries",
    skills: ["React", "Angular", "Node.js", "Express.js", "Bootstrap", "Tailwind CSS", "PrimeNG"],
    color: "from-cyan-500 to-blue-600",
  },
  {
    title: "Tools & Databases",
    skills: ["Figma", "MongoDB", "Git", "JIRA", "Postman", "Docker"],
    color: "from-cyan-500 to-blue-600",
  },
]

export default function Skills() {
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
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 relative">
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
                Skills & Expertise
              </span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full" />
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {skillCategories.map((category, idx) => (
              <div
                key={category.title}
                className={`group transform transition-all duration-500 delay-${idx * 100} ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
              >
                <div className="p-8 rounded-2xl bg-muted/50 hover:bg-muted border border-border/50 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10">
                  {/* Category Title */}
                  <h3
                    className={`text-xl font-bold mb-6 bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}
                  >
                    {category.title}
                  </h3>

                  {/* Skills Tags */}
                  <div className="flex flex-wrap gap-3">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-4 py-2 bg-background/50 border border-border/50 rounded-lg text-sm font-medium text-foreground/80 hover:bg-cyan-500/10 hover:border-cyan-500/50 transition-all duration-300 transform hover:scale-105"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
