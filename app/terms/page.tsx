"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import StickyContactButton from "@/components/sticky-contact-button"

export default function TermsPage() {
  const [language, setLanguage] = useState<"en" | "fr">("en")
  const [isDark, setIsDark] = useState(false)

  return (
    <div className="bg-background text-foreground transition-colors duration-300">
      <Navigation language={language} setLanguage={setLanguage} isDark={isDark} setIsDark={setIsDark} />
      <StickyContactButton language={language} />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-8 text-primary">
          {language === "en" ? "Terms of Service" : "Conditions d'Utilisation"}
        </h1>

        <div className="prose dark:prose-invert max-w-none space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4">{language === "en" ? "Introduction" : "Introduction"}</h2>
            <p>
              {language === "en"
                ? 'These Terms of Service ("Terms") govern your use of this portfolio website operated by Nour Rahmouni. By accessing and using this website, you accept and agree to be bound by and comply with these Terms.'
                : "Ces Conditions d'Utilisation régissent votre utilisation de ce site de portfolio exploité par Nour Rahmouni. En accédant et en utilisant ce site, vous acceptez d'être lié par ces Conditions."}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              {language === "en" ? "Use License" : "Licence d'Utilisation"}
            </h2>
            <p>
              {language === "en"
                ? "Permission is granted to temporarily download one copy of the materials (information or software) on our website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title."
                : "La permission est accordée de télécharger temporairement une copie des matériaux de notre site pour une visualisation personnelle et non commerciale uniquement."}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              {language === "en" ? "Disclaimer" : "Clause de Non-Responsabilité"}
            </h2>
            <p>
              {language === "en"
                ? "The materials on our website are provided on an 'as is' basis. Nour Rahmouni makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose."
                : 'Les matériaux de notre site sont fournis "tels quels". Nour Rahmouni ne fait aucune garantie et décline toute responsabilité.'}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              {language === "en" ? "Limitations" : "Limitations de Responsabilité"}
            </h2>
            <p>
              {language === "en"
                ? "In no event shall Nour Rahmouni or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on this website."
                : "Nour Rahmouni ne sera en aucun cas responsable des dommages découlant de l'utilisation ou de l'impossibilité d'utiliser ce site."}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              {language === "en" ? "Accuracy of Materials" : "Exactitude des Matériaux"}
            </h2>
            <p>
              {language === "en"
                ? "The materials appearing on our website could include technical, typographical, or photographic errors. Nour Rahmouni does not warrant that any of the materials on this website are accurate, complete, or current."
                : "Les matériaux de notre site pourraient contenir des erreurs. Nour Rahmouni ne garantit pas l'exactitude de tous les matériaux."}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">{language === "en" ? "Links" : "Liens"}</h2>
            <p>
              {language === "en"
                ? "Nour Rahmouni has not reviewed all of the sites linked to this website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by Nour Rahmouni."
                : "Nour Rahmouni n'est pas responsable du contenu des sites liés. L'inclusion de tout lien n'implique pas d'approbation."}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">{language === "en" ? "Modifications" : "Modifications"}</h2>
            <p>
              {language === "en"
                ? "Nour Rahmouni may revise these Terms of Service for this website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these Terms of Service."
                : "Nour Rahmouni peut réviser ces Conditions à tout moment. En utilisant ce site, vous acceptez la version actuelle."}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">{language === "en" ? "Governing Law" : "Loi Applicable"}</h2>
            <p>
              {language === "en"
                ? "These Terms and Conditions are governed by and construed in accordance with the laws of Morocco, and you irrevocably submit to the exclusive jurisdiction of the courts in that location."
                : "Ces Conditions sont régies par les lois du Maroc et vous acceptez la juridiction exclusive des tribunaux marocains."}
            </p>
          </section>
        </div>
      </main>
    </div>
  )
}
