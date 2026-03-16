import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" })

export const metadata: Metadata = {
  title: "Alex Chen | Senior Software Engineer",
  description:
    "Senior Software Engineer specializing in building exceptional digital experiences. Focused on creating accessible, human-centered products.",
  keywords: ["Software Engineer", "Frontend Developer", "React", "Next.js", "TypeScript"],
  authors: [{ name: "Alex Chen" }],
  openGraph: {
    title: "Alex Chen | Senior Software Engineer",
    description: "Senior Software Engineer specializing in building exceptional digital experiences.",
    type: "website",
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: "#0a192f",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
