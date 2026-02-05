"use client"

import { Moon, Sun, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Logo from "@/components/logo"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

interface NavigationProps {
  language: "en" | "fr"
  setLanguage: (lang: "en" | "fr") => void
  isDark: boolean
  setIsDark: (isDark: boolean) => void
}

export default function Navigation({ language, setLanguage, isDark, setIsDark }: NavigationProps) {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { href: "/", label: { en: "Home", fr: "Accueil" } },
    { href: "/projects", label: { en: "Projects", fr: "Projets" } },
    { href: "/contact", label: { en: "Contact", fr: "Contact" } },
  ]

  return (
    <nav className="sticky top-0 z-50 glass-card border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Logo />

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative px-5 py-2.5 rounded-lg text-sm font-medium transition-colors duration-300 ${
                pathname === item.href
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              }`}
            >
              {item.label[language]}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {/* Language Toggle */}
          <div className="hidden sm:flex items-center glass-card rounded-lg p-1">
            <button
              onClick={() => setLanguage("en")}
              className={`px-4 py-2 rounded-md transition-colors duration-300 text-sm font-semibold ${
                language === "en"
                  ? "bg-secondary text-secondary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage("fr")}
              className={`px-4 py-2 rounded-md transition-colors duration-300 text-sm font-semibold ${
                language === "fr"
                  ? "bg-secondary text-secondary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              FR
            </button>
          </div>

          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsDark(!isDark)}
            className="rounded-lg w-12 h-12 glass-card hover:bg-secondary/30 transition-colors duration-300"
          >
            {isDark ? <Sun className="h-5 w-5 text-secondary" /> : <Moon className="h-5 w-5 text-primary" />}
          </Button>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden rounded-lg w-12 h-12"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-card border-t border-border/50 p-4 stagger-children">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all mb-2 ${
                pathname === item.href
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted/50"
              }`}
            >
              {item.label[language]}
            </Link>
          ))}
          <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border/50">
            <button
              onClick={() => setLanguage("en")}
              className={`flex-1 px-4 py-2 rounded-xl text-sm font-medium ${
                language === "en" ? "bg-secondary text-secondary-foreground" : "bg-muted text-muted-foreground"
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLanguage("fr")}
              className={`flex-1 px-4 py-2 rounded-xl text-sm font-medium ${
                language === "fr" ? "bg-secondary text-secondary-foreground" : "bg-muted text-muted-foreground"
              }`}
            >
              Français
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}
