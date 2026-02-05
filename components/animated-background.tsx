"use client"

import { useEffect, useState } from "react"

export default function AnimatedBackground() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Grid pattern */}
      <div className="absolute inset-0 grid-pattern opacity-50" />

      {/* Animated gradient overlay */}
      <div className="absolute inset-0 animated-gradient-bg" />

      {/* Floating orbs */}
      <div className="floating-orb floating-orb-blue w-96 h-96 -top-48 -right-48" style={{ animationDelay: "0s" }} />
      <div className="floating-orb floating-orb-yellow w-80 h-80 top-1/3 -left-40" style={{ animationDelay: "2s" }} />
      <div className="floating-orb floating-orb-blue w-64 h-64 bottom-20 right-1/4" style={{ animationDelay: "4s" }} />
      <div
        className="floating-orb floating-orb-yellow w-72 h-72 -bottom-36 left-1/3"
        style={{ animationDelay: "6s" }}
      />

      {/* Blob shapes */}
      <div className="blob w-[500px] h-[500px] -top-64 left-1/4 opacity-60" />
      <div className="blob w-[400px] h-[400px] bottom-0 right-0 opacity-40" style={{ animationDelay: "3s" }} />
    </div>
  )
}
