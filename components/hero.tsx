"use client"

import { useEffect, useState } from "react"
import { ChevronDown, Github, Linkedin, Mail, Phone } from "lucide-react"

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Main Heading */}
        <div
          className={`transform transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 bg-clip-text text-transparent leading-tight">
            Adhya S Bhat
          </h1>
          <p className="text-xl sm:text-2xl text-foreground/70 mb-8 font-light">
           Frontend Developer 
          </p>
        </div>

        {/* Description */}
        <div
          className={`transform transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto mb-12 leading-relaxed">
            Crafting beautiful, scalable web experiences with React, Angular, and Node.js. Passionate about clean code,
            performance optimization, and creating intuitive user interfaces.
          </p>
        </div>

        {/* Social Links */}
        <div
          className={`flex justify-center gap-6 mb-12 transform transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {[
            { icon: Github, href: "https://github.com/adhyasbhat", label: "GitHub" },
            { icon: Linkedin, href: "https://linkedin.com/in/adhyasbhat", label: "LinkedIn" },
            { icon: Mail, href: "mailto:adhyasbhat@gmail.com", label: "Email" },
            { icon: Phone, href: "tel:+917996612111", label: "Phone" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg bg-muted hover:bg-accent hover:text-accent-foreground transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
              aria-label={label}
            >
              <Icon size={24} />
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div
          className={`transform transition-all duration-1000 delay-400 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <a
            href="#about"
            className="inline-block px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105"
          >
            Explore My Work
          </a>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown size={32} className="text-foreground/40" />
        </div>
      </div>
    </section>
  )
}
