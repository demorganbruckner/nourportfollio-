"use client"

import { useEffect } from "react"

export function FacebookPixel() {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID) {
      ;(window as any).fbq ||
        (() => {
          const f = (window as any).fbq
          if (!f) {
            const fbq = () => {
              fbq.callMethod ? fbq.callMethod.apply(fbq, arguments as any) : fbq.queue.push(arguments)
            }
            ;(window as any).fbq = fbq
            fbq.push = fbq
            fbq.loaded = true
            fbq.version = "2.0"
            fbq.queue = [] as any[]

            const s = document.createElement("script")
            s.async = true
            s.src = "https://connect.facebook.net/en_US/fbevents.js"
            document.head.appendChild(s)
          }
        })()
      ;(window as any).fbq("init", process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID)
      ;(window as any).fbq("track", "PageView")
    }
  }, [])

  return null
}
