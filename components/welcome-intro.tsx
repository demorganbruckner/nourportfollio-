"use client"

import { useState, useEffect } from "react"
import { Code, Rocket, BarChart3, Globe, Zap, Target } from "lucide-react"

interface WelcomeIntroProps {
  onComplete: () => void
  language: "en" | "fr"
}

export default function WelcomeIntro({ onComplete, language }: WelcomeIntroProps) {
  const [phase, setPhase] = useState(0)
  const [isExiting, setIsExiting] = useState(false)

  const content = {
    en: {
      welcome: "Welcome to",
      workspace: "My Digital Workspace",
      tagline: "Where Marketing Meets Innovation",
      ready: "Let's Build Something Amazing Together",
      loading: ["Initializing...", "Loading Assets...", "Preparing Experience...", "Almost Ready..."],
    },
    fr: {
      welcome: "Bienvenue dans",
      workspace: "Mon Espace Digital",
      tagline: "Où le Marketing Rencontre l'Innovation",
      ready: "Construisons Quelque Chose d'Incroyable Ensemble",
      loading: ["Initialisation...", "Chargement...", "Préparation...", "Presque Prêt..."],
    },
  }

  const t = content[language]

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 500),
      setTimeout(() => setPhase(2), 1500),
      setTimeout(() => setPhase(3), 2500),
      setTimeout(() => setPhase(4), 3500),
      setTimeout(() => {
        setIsExiting(true)
        setTimeout(onComplete, 800)
      }, 5000),
    ]
    return () => timers.forEach(clearTimeout)
  }, [onComplete])

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden transition-all duration-800 ${
        isExiting ? "opacity-0 scale-110" : "opacity-100 scale-100"
      }`}
      style={{
        background:
          "linear-gradient(135deg, oklch(0.12 0.02 240) 0%, oklch(0.18 0.03 250) 50%, oklch(0.12 0.02 240) 100%)",
      }}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(oklch(0.55 0.25 250 / 0.3) 1px, transparent 1px),
              linear-gradient(90deg, oklch(0.55 0.25 250 / 0.3) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
            animation: "gridMove 20s linear infinite",
          }}
        />

        {/* Floating orbs */}
        <div
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-lg blur-[100px] animate-pulse"
          style={{ background: "oklch(0.55 0.25 250 / 0.4)" }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-lg blur-[120px] animate-pulse"
          style={{ background: "oklch(0.8 0.2 85 / 0.3)", animationDelay: "1s" }}
        />
        <div
          className="absolute top-1/2 right-1/3 w-48 h-48 rounded-lg blur-[80px] animate-pulse"
          style={{ background: "oklch(0.65 0.25 250 / 0.3)", animationDelay: "2s" }}
        />

        {/* Floating icons */}
        <div className="absolute inset-0">
          {[Code, Rocket, BarChart3, Globe, Zap, Target].map((Icon, i) => (
            <div
              key={i}
              className="absolute text-primary/20"
              style={{
                top: `${15 + i * 15}%`,
                left: `${10 + i * 15}%`,
                animation: `floatIcon ${6 + i}s ease-in-out infinite`,
                animationDelay: `${i * 0.5}s`,
              }}
            >
              <Icon size={30 + i * 5} />
            </div>
          ))}
        </div>

        {/* Particle lines */}
        <svg className="absolute inset-0 w-full h-full opacity-30">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="oklch(0.55 0.25 250)" stopOpacity="0" />
              <stop offset="50%" stopColor="oklch(0.55 0.25 250)" stopOpacity="0.5" />
              <stop offset="100%" stopColor="oklch(0.8 0.2 85)" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[...Array(5)].map((_, i) => (
            <line
              key={i}
              x1={`${i * 25}%`}
              y1="0%"
              x2={`${100 - i * 25}%`}
              y2="100%"
              stroke="url(#lineGradient)"
              strokeWidth="1"
              className="animate-pulse"
              style={{ animationDelay: `${i * 0.3}s` }}
            />
          ))}
        </svg>
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-4 max-w-4xl">
        {/* Logo animation */}
        <div
          className={`mb-8 transition-all duration-700 ${
            phase >= 1 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="relative inline-block">
            <div
              className="w-24 h-24 mx-auto rounded-2xl p-1 animate-pulse"
              style={{
                background: "linear-gradient(135deg, oklch(0.55 0.25 250) 0%, oklch(0.8 0.2 85) 100%)",
              }}
            >
              <div className="w-full h-full bg-background rounded-xl flex items-center justify-center overflow-hidden">
                <img src="/nr-logo.png" alt="NR Logo" className="w-20 h-20 object-contain" />
              </div>
            </div>
            {/* Glow ring */}
            <div
              className="absolute inset-0 rounded-2xl animate-ping opacity-30"
              style={{
                background: "linear-gradient(135deg, oklch(0.55 0.25 250) 0%, oklch(0.8 0.2 85) 100%)",
              }}
            />
          </div>
        </div>

        {/* Welcome text */}
        <div
          className={`transition-all duration-700 delay-200 ${
            phase >= 2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-primary/80 text-lg font-medium tracking-widest uppercase mb-2">{t.welcome}</p>
          <h1
            className="text-5xl md:text-7xl font-bold mb-4"
            style={{
              background: "linear-gradient(135deg, oklch(1 0 0) 0%, oklch(0.55 0.25 250) 50%, oklch(0.8 0.2 85) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {t.workspace}
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-2">{t.tagline}</p>
        </div>

        {/* Typing effect tagline */}
        <div
          className={`my-8 transition-all duration-700 delay-300 ${
            phase >= 3 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <Code className="w-4 h-4 text-primary" />
              Developer
            </span>
            <span className="w-1 h-1 rounded-full bg-primary" />
            <span className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-secondary" />
              Marketer
            </span>
            <span className="w-1 h-1 rounded-full bg-secondary" />
            <span className="flex items-center gap-2">
              <Rocket className="w-4 h-4 text-accent" />
              Innovator
            </span>
          </div>
        </div>

        <div
          className={`transition-all duration-700 delay-500 ${
            phase >= 4 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-lg text-foreground/80 mb-6">{t.ready}</p>
          <div className="w-64 mx-auto h-1 bg-muted/30 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{
                background: "linear-gradient(90deg, oklch(0.55 0.25 250) 0%, oklch(0.8 0.2 85) 100%)",
                animation: "progressFill 1.5s ease-out forwards",
              }}
            />
          </div>
        </div>

        {/* Loading indicators */}
        <div className={`mt-12 transition-all duration-700 ${phase >= 1 ? "opacity-100" : "opacity-0"}`}>
          <div className="flex items-center justify-center gap-2">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-2 h-2 rounded-full bg-primary animate-bounce"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-2">{t.loading[Math.min(phase, 3)]}</p>
        </div>
      </div>

      <style jsx>{`
        @keyframes gridMove {
          0% { transform: translate(0, 0); }
          100% { transform: translate(60px, 60px); }
        }
        @keyframes floatIcon {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }
        @keyframes progressFill {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  )
}
