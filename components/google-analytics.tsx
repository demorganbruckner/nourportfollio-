"use client"

import { useEffect } from "react"

export function GoogleAnalytics() {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_GA_ID) {
      const script = document.createElement("script")
      script.src = `https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`
      script.async = true
      document.head.appendChild(script)

      window.dataLayer = window.dataLayer || []
      function gtag(...args: any[]) {
        window.dataLayer.push(arguments)
      }
      gtag("js", new Date())
      gtag("config", process.env.NEXT_PUBLIC_GA_ID)
      ;(window as any).gtag = gtag
    }
  }, [])

  return null
}
