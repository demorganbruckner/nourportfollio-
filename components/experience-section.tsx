import { Briefcase, Calendar } from "lucide-react"

const experiences = {
  en: [
    {
      title: "Freelance Media Buyer",
      company: "Universal Visa",
      period: "2025 - Present",
      description: [
        "Freelance collaboration with Universal Visa for digital growth",
        "Website development and optimization: https://universalvisa.org/",
        "Launch and management of Google Ads and Social Media campaigns",
        "Optimization of performance metrics (qualified traffic & visibility)",
      ],
    },
    {
      title: "Charitable Project Developer",
      company: "CAPITAL-COMPÉTENCES (France)",
      period: "2024 - Present",
      description: [
        "Web development of association website and event landing pages",
        "Backend form implementation for participant and lead data collection",
        "Launch and optimization of Google Ads campaigns with documented positive results",
        "Qualified traffic generation and increased association visibility",
      ],
    },
    {
      title: "CPA Marketing - OGAds",
      company: "OGAds",
      period: "2022 - Present",
      description: [
        "Organic traffic generation via Pinterest & YouTube: creation of optimized Pins and video teasers directing qualified audiences to Content Lockers",
        "Design of responsive landing pages with Content Locker integration, maximizing lead capture",
        "Launch of Facebook Ads campaigns (sponsored posts and Reels) generating qualified traffic",
        "Daily analysis of key indicators (CTR, CPL) with continuous optimization for maximum ROI",
      ],
    },
    {
      title: "CPA Marketing - ClickBank",
      company: "ClickBank",
      period: "2022 - Present",
      description: [
        "Creation and optimization of SEO-friendly WordPress site",
        "Writing product reviews and blog articles to strengthen authority and improve organic traffic",
        "Deployment of Google Ads Search & Display campaigns with precise targeting",
        "Tracking and reporting via Google Analytics (bounce rate, pages/session, revenue per channel)",
      ],
    },
    {
      title: "CPA Marketing - ClickDealer",
      company: "ClickDealer",
      period: "2022 - Present",
      description: [
        "Integration and testing of CPA offers, tracking pixel configuration",
        "Management of Google Ads Search/Display campaigns in SKAG format to improve Quality Score",
        "Rapid creation of mini-sites and Landing Pages with AI tools (v0.dev) for scalability",
        "Launch of TikTok Ads campaigns with native videos and daily optimization",
      ],
    },
    {
      title: "Dropshipping",
      company: "eBay",
      period: "2021 - 2022",
      description: [
        "Bulk purchase of Windows keys and business applications from suppliers (z2u.com, G2G.com) for resale on eBay.com",
        "Product listing optimization (SEO, descriptions, visuals) and customer service management with satisfaction rate > 95%",
        "Performance tracking (margin, stock) and pricing strategy adjustment to maximize profits",
      ],
    },
    {
      title: "Affiliate Marketing",
      company: "Admitad",
      period: "2021 - 2022",
      description: [
        "Promotion of AliExpress, Banggood and Gearbest products via optimized Landing Pages and email campaigns",
        "Segmentation and analysis of open and click data to target receptive prospects",
        "Continuous optimization of design and content to improve conversion rate",
      ],
    },
    {
      title: "Media Buyer Intern",
      company: "Ajicod Agency, Inezgane",
      period: "2020",
      description: [
        "Participated in the management of digital advertising campaigns and optimization of media performance",
      ],
    },
  ],
  fr: [
    {
      title: "Media Buyer Freelance",
      company: "Universal Visa",
      period: "2025 - Actuellement",
      description: [
        "Collaboration freelance avec Universal Visa pour la croissance digitale",
        "Développement et optimisation du site web : https://universalvisa.org/",
        "Lancement et gestion de campagnes Google Ads et Social Media",
        "Optimisation des performances (trafic qualifié & visibilité)",
      ],
    },
    {
      title: "Développeur Projet Caritatif",
      company: "CAPITAL-COMPÉTENCES (France)",
      period: "2024 - Actuellement",
      description: [
        "Développement du site web et landing pages pour événements de l'association",
        "Mise en place d'un back-end form pour la collecte de données (participants & leads)",
        "Lancement et optimisation de campagnes Google Ads avec résultats positifs documentés",
        "Génération de trafic qualifié et augmentation de la visibilité de l'association",
      ],
    },
    {
      title: "CPA Marketing - OGAds",
      company: "OGAds",
      period: "2022 - Actuellement",
      description: [
        "Génération de trafic organique via Pinterest & YouTube : création de Pins optimisés et de teasers vidéo dirigeant un public qualifié vers les Content Lockers",
        "Conception de landing pages responsives avec intégration de Content Locker, maximisant la capture de leads",
        "Lancement de campagnes Facebook Ads (publications et Reels sponsorisés) générant du trafic qualifié",
        "Analyse quotidienne des indicateurs clés (CTR, CPL) avec optimisation continue pour un ROI maximal",
      ],
    },
    {
      title: "CPA Marketing - ClickBank",
      company: "ClickBank",
      period: "2022 - Actuellement",
      description: [
        "Création et optimisation d'un site WordPress SEO-friendly",
        "Rédaction de revues de produits et d'articles de blog pour renforcer l'autorité et améliorer le trafic organique",
        "Déploiement de campagnes Google Ads Search & Display avec ciblage précis",
        "Suivi et reporting via Google Analytics (taux de rebond, pages/session, revenus par canal)",
      ],
    },
    {
      title: "CPA Marketing - ClickDealer",
      company: "ClickDealer",
      period: "2022 - Actuellement",
      description: [
        "Intégration et test d'offres CPA, configuration des pixels de tracking",
        "Gestion de campagnes Google Ads Search/Display en format SKAG pour améliorer le Quality Score",
        "Création rapide de mini-sites et Landing Pages avec outils IA (v0.dev) pour scalabilité",
        "Lancement de campagnes TikTok Ads avec vidéos natives et optimisation quotidienne",
      ],
    },
    {
      title: "Dropshipping",
      company: "eBay",
      period: "2021 - 2022",
      description: [
        "Achat en gros de clés Windows et d'applications d'entreprise auprès de fournisseurs pour revente sur eBay.com",
        "Optimisation des fiches produit (SEO, descriptions, visuels) et gestion du service client avec satisfaction > 95%",
        "Suivi des performances (marge, stock) et ajustement de la stratégie tarifaire pour maximiser les profits",
      ],
    },
    {
      title: "Marketing d'Affiliation",
      company: "Admitad",
      period: "2021 - 2022",
      description: [
        "Promotion de produits d'AliExpress, Banggood et Gearbest via des Landing Pages optimisées et campagnes d'emailing",
        "Segmentation et analyse des données d'ouverture et de clic pour cibler les prospects réceptifs",
        "Optimisation continue du design et du contenu pour améliorer le taux de conversion",
      ],
    },
    {
      title: "Stagiaire Media Buyer",
      company: "Ajicod Agency, Inezgane",
      period: "2020",
      description: [
        "Participé à la gestion de campagnes publicitaires digitales et à l'optimisation des performances médias",
      ],
    },
  ],
}

interface ExperienceSectionProps {
  language: "en" | "fr"
}

export default function ExperienceSection({ language }: ExperienceSectionProps) {
  const t = language === "en" ? "Experience" : "Expérience"
  const items = experiences[language]

  return (
    <section id="experience" className="py-20">
      <div className="flex items-center gap-4 mb-12">
        <div className="p-3 rounded-2xl bg-primary/10 text-primary">
          <Briefcase className="w-8 h-8" />
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-gradient">{t}</h2>
      </div>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary/20 hidden md:block" />

        <div className="space-y-8">
          {items.map((exp, idx) => (
            <div
              key={idx}
              className="relative pl-0 md:pl-20 animate-in fade-in slide-in-from-bottom-8 duration-700"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              {/* Timeline dot */}
              <div className="hidden md:flex absolute left-6 top-8 w-5 h-5 rounded-full bg-primary border-4 border-background shadow-lg shadow-primary/30" />

              <div className="glass-card rounded-2xl p-6 hover-lift">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground">{exp.title}</h3>
                    <p className="text-primary font-semibold mt-1">{exp.company}</p>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 text-secondary-foreground w-fit">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm font-semibold whitespace-nowrap">{exp.period}</span>
                  </div>
                </div>
                <ul className="space-y-3">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex gap-3 text-muted-foreground">
                      <span className="w-2 h-2 mt-2 rounded-full bg-secondary shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
