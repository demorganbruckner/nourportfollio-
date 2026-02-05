"use client"

import Link from "next/link"
import { MessageCircle, Sparkles } from "lucide-react"

interface StickyContactButtonProps {
  language: "en" | "fr"
}

export default function StickyContactButton({ language }: StickyContactButtonProps) {
  const label = language === "en" ? "Contact Me" : "Me Contacter"

  return (
    <Link href="/contact" className="fixed bottom-24 right-8 z-40 group" title={label}>
      <div className="relative">
        {/* Button */}
        <div className="relative flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:scale-105">
          <MessageCircle className="h-5 w-5" />
          <span className="hidden sm:inline">{label}</span>
        </div>
      </div>
    </Link>
  )
}
