"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import StickyContactButton from "@/components/sticky-contact-button"

export default function PrivacyPage() {
  const [language, setLanguage] = useState<"en" | "fr">("en")
  const [isDark, setIsDark] = useState(false)

  return (
    <div className="bg-background text-foreground transition-colors duration-300">
      <Navigation language={language} setLanguage={setLanguage} isDark={isDark} setIsDark={setIsDark} />
      <StickyContactButton language={language} />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-8 text-primary">
          {language === "en" ? "Privacy Policy" : "Politique de Confidentialité"}
        </h1>

        <div className="prose dark:prose-invert max-w-none space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4">{language === "en" ? "Introduction" : "Introduction"}</h2>
            <p>
              {language === "en"
                ? 'Nour Rahmouni ("we," "us," "our," or "Company") operates the portfolio website. This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service and the choices you have associated with that data.'
                : 'Nour Rahmouni ("nous," "notre," etc.) opère ce site de portfolio. Cette page vous informe de nos politiques concernant la collecte, l\'utilisation et la divulgation des données personnelles lorsque vous utilisez notre Service.'}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              {language === "en" ? "Information Collection and Use" : "Collecte et Utilisation des Informations"}
            </h2>
            <p>
              {language === "en"
                ? "We collect several different types of information for various purposes to provide and improve our Service to you."
                : "Nous collectons plusieurs types d'informations différentes à diverses fins pour vous fournir et améliorer notre Service."}
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                {language === "en"
                  ? "Contact Information (name, email, phone)"
                  : "Informations de Contact (nom, email, téléphone)"}
              </li>
              <li>{language === "en" ? "Usage Data and Analytics" : "Données d'utilisation et Analytics"}</li>
              <li>{language === "en" ? "Cookies and Tracking Technologies" : "Cookies et Technologies de Suivi"}</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              {language === "en" ? "Use of Data" : "Utilisation des Données"}
            </h2>
            <p>
              {language === "en"
                ? "Nour Rahmouni uses the collected data for various purposes: to provide and maintain our Service, to notify you about changes to our Service, to allow you to participate in interactive features, to gather analysis or valuable information, and to monitor the usage of our Service."
                : "Nour Rahmouni utilise les données collectées pour diverses fins: fournir et maintenir notre Service, vous notifier des modifications, vous permettre de participer aux fonctionnalités interactives, etc."}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              {language === "en" ? "Security of Data" : "Sécurité des Données"}
            </h2>
            <p>
              {language === "en"
                ? "The security of your data is important to us but remember that no method of transmission over the Internet or method of electronic storage is 100% secure."
                : "La sécurité de vos données est importante pour nous, mais rappelez-vous qu'aucune méthode de transmission sur Internet n'est 100% sûre."}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">{language === "en" ? "Contact Us" : "Nous Contacter"}</h2>
            <p>
              {language === "en"
                ? "If you have any questions about this Privacy Policy, please contact us at: nourcontact01@gmail.com or +212 690 177 522"
                : "Si vous avez des questions sur cette Politique de Confidentialité, contactez-nous à: nourcontact01@gmail.com ou +212 690 177 522"}
            </p>
          </section>
        </div>
      </main>
    </div>
  )
}
