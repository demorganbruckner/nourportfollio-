import Link from "next/link"
import Logo from "@/components/logo"
import { Linkedin, Instagram, Mail, Phone, MapPin } from "lucide-react"

interface FooterProps {
  language: "en" | "fr"
}

export default function Footer({ language }: FooterProps) {
  return (
    <footer className="relative mt-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent" />

      <div className="relative glass-card border-t border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {/* Brand */}
            <div className="md:col-span-1">
              <Logo />
              <p className="text-muted-foreground mt-4 text-sm leading-relaxed">
                {language === "en"
                  ? "Professional digital marketing specialist and web developer based in Agadir, Morocco."
                  : "Spécialiste en marketing numérique et développeur web professionnel basé à Agadir, Maroc."}
              </p>
              {/* Social Links */}
              <div className="flex gap-3 mt-6">
                <a
                  href="https://www.linkedin.com/in/nour-rahmouni-354a67200"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-md glass-card hover:bg-primary hover:text-primary-foreground transition-all"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="https://www.instagram.com/nour_rahmounii"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-md glass-card hover:bg-secondary hover:text-secondary-foreground transition-all"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-bold mb-6">{language === "en" ? "Quick Links" : "Liens Rapides"}</h3>
              <ul className="space-y-3">
                {[
                  { href: "/", label: language === "en" ? "Home" : "Accueil" },
                  { href: "/projects", label: language === "en" ? "Projects" : "Projets" },
                  { href: "/contact", label: language === "en" ? "Contact" : "Contact" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="text-lg font-bold mb-6">{language === "en" ? "Legal" : "Légal"}</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/privacy" className="text-muted-foreground hover:text-primary transition-colors">
                    {language === "en" ? "Privacy Policy" : "Politique de Confidentialité"}
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="text-muted-foreground hover:text-primary transition-colors">
                    {language === "en" ? "Terms of Service" : "Conditions d'Utilisation"}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-lg font-bold mb-6">{language === "en" ? "Contact" : "Contact"}</h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-muted-foreground">
                  <Mail className="w-5 h-5 text-primary" />
                  <span>nourcontact01@gmail.com</span>
                </li>
                <li className="flex items-center gap-3 text-muted-foreground">
                  <Phone className="w-5 h-5 text-primary" />
                  <span>+212 690 177 522</span>
                </li>
                <li className="flex items-center gap-3 text-muted-foreground">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span>{language === "en" ? "Agadir, Morocco" : "Agadir, Maroc"}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-border/50 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-sm">
              &copy; 2025 Nour Rahmouni. {language === "en" ? "All rights reserved." : "Tous droits réservés."}
            </p>
            <p className="text-muted-foreground text-sm flex items-center gap-2">
              {language === "en" ? "Built with" : "Créé avec"}
              <span className="text-red-500">❤</span>
              {language === "en" ? "and" : "et"}
              <span className="text-secondary font-semibold">Next.js</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
