"use client"

import { Github, Linkedin, Mail, Phone } from "lucide-react"
import logo from "../public/Logo.png"
export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border/50 bg-muted/30 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                <img src={logo.src} alt="Logo" className="h-8 w-8 object-contain" />
              </div>
              <span className="font-bold text-lg bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                Adhya
              </span>
            </div>
            <p className="text-foreground/60 text-sm">Frontend Developer crafting beautiful digital experiences.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["About", "Skills", "Experience", "Education"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-foreground/60 hover:text-cyan-500 transition-colors duration-300 text-sm flex items-center gap-2 group"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Get In Touch</h4>
            <div className="space-y-3">
              <a
                href="mailto:adhyasbhat@gmail.com"
                className="flex items-center gap-2 text-foreground/60 hover:text-cyan-500 transition-colors duration-300 text-sm"
              >
                <Mail size={16} />
                adhyasbhat@gmail.com
              </a>
              <a
                href="tel:+917996612111"
                className="flex items-center gap-2 text-foreground/60 hover:text-cyan-500 transition-colors duration-300 text-sm"
              >
                <Phone size={16} />
                +91-7996612111
              </a>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-border/50 pt-8 flex items-center justify-between">
          <p className="text-foreground/60 text-sm">© {currentYear} Adhya S Bhat. All rights reserved.</p>
          <div className="flex gap-4">
            {[
              { icon: Github, href: "https://github.com/adhyasbhat", label: "GitHub" },
              { icon: Linkedin, href: "https://linkedin.com/in/adhyasbhat", label: "LinkedIn" },
              { icon: Mail, href: "mailto:adhyasbhat@gmail.com", label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-muted hover:bg-accent hover:text-accent-foreground transition-all duration-300 transform hover:scale-110"
                aria-label={label}
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
