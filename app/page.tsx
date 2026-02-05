"use client"

import { useState, useEffect } from "react"
import Navigation from "@/components/navigation"
import HeroSection from "@/components/hero-section"
import ExperienceSection from "@/components/experience-section"
import SkillsSection from "@/components/skills-section"
import EducationSection from "@/components/education-section"
import LanguagesSection from "@/components/languages-section"
import ContactSection from "@/components/contact-section"
import StickyContactButton from "@/components/sticky-contact-button"
import Footer from "@/components/footer"
import TrustBadges from "@/components/trust-badges"
import AnimatedBackground from "@/components/animated-background"
import PageTransition from "@/components/page-transition"
import WelcomeIntro from "@/components/welcome-intro"

export default function Home() {
  const [language, setLanguage] = useState<"en" | "fr">("en")
  const [isDark, setIsDark] = useState(false)
  const [showIntro, setShowIntro] = useState(true)

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [isDark])

  useEffect(() => {
    const introPlayed = sessionStorage.getItem("introAnimationPlayed")
    if (introPlayed === "true") {
      setShowIntro(false)
    }
  }, [])

  const handleIntroComplete = () => {
    setShowIntro(false)
    sessionStorage.setItem("introAnimationPlayed", "true")
  }

  if (showIntro) {
    return <WelcomeIntro language={language} onComplete={handleIntroComplete} />
  }

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-500">
      <AnimatedBackground />
      <Navigation language={language} setLanguage={setLanguage} isDark={isDark} setIsDark={setIsDark} />
      <StickyContactButton language={language} />
      <PageTransition>
        <HeroSection language={language} />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TrustBadges language={language} />
          <ExperienceSection language={language} />
          <SkillsSection language={language} />
          <EducationSection language={language} />
          <LanguagesSection language={language} />
          <ContactSection language={language} />
        </main>
      </PageTransition>
      <Footer language={language} />
    </div>
  )
}
