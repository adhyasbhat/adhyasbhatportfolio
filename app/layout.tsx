import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Adhya S Bhat - Frontend Developer",
  description:
    "Professional portfolio of Adhya S Bhat, a frontend developer specializing in React, Angular, and Node.js",
  generator: "v0.app",
  // icons:{
  //   icon:"/Logo.png?v=1"
  // } 
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
       <link rel="icon" type="image/png" href="/Logo.png?v=1" />
      </head>
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
