"use client"

import { useState, useEffect } from "react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import AnimatedBackground from "@/components/animated-background"
import PageTransition from "@/components/page-transition"
import { Mail, Phone, MapPin, Linkedin, Instagram, Send, MessageCircle } from "lucide-react"
import Image from "next/image"

const content = {
  en: {
    title: "Let's Connect",
    subtitle: "Get in Touch",
    description:
      "I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.",
    email: "Email",
    phone: "Phone",
    location: "Location",
    locationValue: "Agadir, Morocco",
    followMe: "Follow Me",
    sendMessage: "Send a Message",
    whatsapp: "WhatsApp",
  },
  fr: {
    title: "Connectons-nous",
    subtitle: "Entrez en Contact",
    description:
      "Je suis toujours ouvert à discuter de nouveaux projets, d'idées créatives ou d'opportunités de faire partie de vos visions.",
    email: "Email",
    phone: "Téléphone",
    location: "Localisation",
    locationValue: "Agadir, Maroc",
    followMe: "Suivez-moi",
    sendMessage: "Envoyer un Message",
    whatsapp: "WhatsApp",
  },
}

export default function ContactPage() {
  const [language, setLanguage] = useState<"en" | "fr">("en")
  const [isDark, setIsDark] = useState(false)
  const t = content[language]

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [isDark])

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-500">
      <AnimatedBackground />
      <Navigation language={language} setLanguage={setLanguage} isDark={isDark} setIsDark={setIsDark} />

      <PageTransition>
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="stagger-children">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-2xl bg-primary/10 text-primary">
                  <MessageCircle className="w-8 h-8" />
                </div>
                <h1 className="text-5xl md:text-6xl font-bold text-gradient">{t.title}</h1>
              </div>

              <p className="text-xl text-primary font-semibold mb-4">{t.subtitle}</p>
              <p className="text-lg text-muted-foreground mb-10 max-w-lg">{t.description}</p>

              {/* Contact Cards */}
              <div className="space-y-4 mb-10">
                {/* WhatsApp */}
                <a
                  href="https://wa.me/qr/IWXFPAZDTVXDN1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card rounded-2xl p-5 flex items-center gap-5 hover-lift group bg-green-500/10 hover:bg-green-500/20 border border-green-500/20"
                >
                  <div className="p-4 rounded-xl bg-green-500 text-white">
                    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-foreground">{t.whatsapp}</p>
                    <p className="text-muted-foreground">
                      {language === "en" ? "Chat with me directly" : "Discutez avec moi directement"}
                    </p>
                  </div>
                  <div className="text-green-500 font-semibold">
                    {language === "en" ? "Open Chat" : "Ouvrir le Chat"}
                  </div>
                </a>

                {/* Phone */}
                <a
                  href="tel:+212690177522"
                  className="glass-card rounded-2xl p-5 flex items-center gap-5 hover-lift group"
                >
                  <div className="p-4 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-bold text-foreground">{t.phone}</p>
                    <p className="text-muted-foreground">+212 690 177 522</p>
                  </div>
                </a>

                {/* Email */}
                <a
                  href="mailto:nourcontact01@gmail.com"
                  className="glass-card rounded-2xl p-5 flex items-center gap-5 hover-lift group"
                >
                  <div className="p-4 rounded-xl bg-secondary/20 text-secondary-foreground group-hover:bg-secondary transition-colors">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-bold text-foreground">{t.email}</p>
                    <p className="text-muted-foreground">nourcontact01@gmail.com</p>
                  </div>
                </a>

                {/* Location */}
                <div className="glass-card rounded-2xl p-5 flex items-center gap-5">
                  <div className="p-4 rounded-xl bg-primary/10 text-primary">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-bold text-foreground">{t.location}</p>
                    <p className="text-muted-foreground">{t.locationValue}</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <p className="font-semibold text-foreground mb-4">{t.followMe}</p>
                <div className="flex gap-4">
                  <a
                    href="https://www.linkedin.com/in/nour-rahmouni-354a67200"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 glass-card rounded-xl hover:bg-primary hover:text-primary-foreground transition-all hover:scale-110"
                  >
                    <Linkedin className="h-6 w-6" />
                  </a>
                  <a
                    href="https://www.instagram.com/nour_rahmounii"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 glass-card rounded-md hover:bg-secondary hover:text-secondary-foreground transition-all hover:scale-110"
                  >
                    <Instagram className="h-6 w-6" />
                  </a>
                  <a
                    href="mailto:nourcontact01@gmail.com"
                    className="p-4 glass-card rounded-xl hover:bg-primary hover:text-primary-foreground transition-all hover:scale-110"
                  >
                    <Send className="h-6 w-6" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                {/* Decorative rings */}
                <div className="absolute -inset-4 rounded-lg border-2 border-dashed border-primary/20 animate-[spin_20s_linear_infinite]" />
                <div className="absolute -inset-8 rounded-lg border-2 border-dashed border-secondary/20 animate-[spin_30s_linear_infinite_reverse]" />

                {/* Mac window style */}
                <div className="mac-window relative">
                  <div className="mac-window-header">
                    <div className="mac-dot mac-dot-red" />
                    <div className="mac-dot mac-dot-yellow" />
                    <div className="mac-dot mac-dot-green" />
                  </div>
                  <div className="relative w-72 h-96 md:w-80 md:h-[420px] overflow-hidden pulse-glow">
                    <Image src="/images/nour-20image-2011.png" alt="Nour Rahmouni" fill className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent" />
                  </div>
                </div>

                {/* Floating badge */}
                <div className="absolute -left-8 bottom-32 glass-card px-5 py-3 rounded-xl shadow-lg animate-float">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
                    </span>
                    <span className="font-semibold text-sm">{language === "en" ? "Available" : "Disponible"}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </PageTransition>

      <Footer language={language} />
    </div>
  )
}
