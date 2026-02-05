"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Download, Briefcase, Sparkles } from "lucide-react"
import dynamic from "next/dynamic"

const Globe3D = dynamic(() => import("./globe-3d").then((mod) => mod.Globe3D), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-slate-950/50" />,
})

const content = {
  en: {
    greeting: "Hello, I'm",
    title: "Nour Rahmouni",
    subtitle: "Digital Marketing Specialist & Web Developer",
    description:
      "I help businesses grow through strategic digital marketing, paid advertising, and modern web solutions. Let's turn your vision into results.",
    cta: "View My Work",
    seeProjects: "See Projects",
    downloadCV: "Download CV",
    available: "Available for freelance",
  },
  fr: {
    greeting: "Bonjour, je suis",
    title: "Nour Rahmouni",
    subtitle: "Spécialiste Marketing Digital & Développeur Web",
    description:
      "J'aide les entreprises à se développer grâce au marketing digital stratégique, à la publicité payante et aux solutions web modernes.",
    cta: "Voir Mon Travail",
    seeProjects: "Voir Les Projets",
    downloadCV: "Télécharger CV",
    available: "Disponible en freelance",
  },
}

interface HeroSectionProps {
  language: "en" | "fr"
}

export default function HeroSection({ language }: HeroSectionProps) {
  const t = content[language]

  return (
    <section className="w-full min-h-[90vh] flex items-center py-12 md:py-20 relative overflow-hidden">
      <div className="hidden lg:block absolute inset-0 w-full h-full z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />
        <div className="absolute inset-0 opacity-60">
          <Globe3D />
        </div>
        {/* Dark overlay to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-slate-900/40 to-slate-950/80" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <div className="stagger-children order-2 lg:order-1">
            {/* Available Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-md glass-card border border-secondary/50 mb-6">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-sm bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-sm h-3 w-3 bg-green-500" />
              </span>
              <span className="text-sm font-medium text-muted-foreground">{t.available}</span>
            </div>

            {/* Greeting */}
            <p className="text-lg md:text-xl text-muted-foreground mb-2">{t.greeting}</p>

            {/* Name */}
            <h1 className="text-5xl md:text-7xl font-bold mb-4 text-gradient leading-tight">{t.title}</h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl font-semibold text-primary mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-secondary" />
              {t.subtitle}
            </p>

            {/* Description */}
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-xl">{t.description}</p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <a
                href="#experience"
                className="group inline-flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:scale-105"
              >
                <Briefcase className="w-5 h-5" />
                {t.cta}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 px-8 py-3 bg-secondary text-secondary-foreground rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:scale-105"
              >
                {t.seeProjects}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="https://drive.google.com/file/d/1f8sMZkbh0Xpd6sXz5etB18PCXVWtPBwS/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-8 py-3 glass-card rounded-lg font-semibold transition-all duration-300 hover:bg-muted/50 hover:scale-105"
              >
                <Download className="w-5 h-5" />
                {t.downloadCV}
              </a>
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative">
              {/* Decorative rings */}
              <div className="absolute -inset-4 rounded-lg border-2 border-dashed border-primary/20 animate-[spin_20s_linear_infinite]" />
              <div className="absolute -inset-8 rounded-lg border-2 border-dashed border-secondary/20 animate-[spin_30s_linear_infinite_reverse]" />

              {/* Main image container */}
              <div className="mac-window relative">
                <div className="mac-window-header">
                  <div className="mac-dot mac-dot-red" />
                  <div className="mac-dot mac-dot-yellow" />
                  <div className="mac-dot mac-dot-green" />
                </div>
                <div className="relative w-64 h-80 sm:w-72 sm:h-96 md:w-80 md:h-[420px] overflow-hidden pulse-glow">
                  <Image
                    src="/images/nour-20image-2011.png"
                    alt="Nour Rahmouni - Digital Marketing Specialist"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 640px) 256px, (max-width: 768px) 288px, 320px"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent" />
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -right-4 top-20 glass-card px-4 py-2 rounded-xl shadow-lg animate-float">
                <span className="text-2xl">🎯</span>
                <span className="ml-2 font-semibold text-sm">Marketing</span>
              </div>
              <div
                className="absolute -left-4 bottom-32 glass-card px-4 py-2 rounded-xl shadow-lg animate-float"
                style={{ animationDelay: "1s" }}
              >
                <span className="text-2xl">💻</span>
                <span className="ml-2 font-semibold text-sm">Developer</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
