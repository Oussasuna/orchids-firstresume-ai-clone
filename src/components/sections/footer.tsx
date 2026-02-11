import React from 'react';
import Image from 'next/image';
import { 
  ArrowUp, 
  Linkedin, 
  Facebook, 
  Instagram, 
  Twitter, 
  Youtube 
} from 'lucide-react';

/**
 * Footer Component
 * 
 * Includes:
 * 1. Community Black Banner CTA
 * 2. Pre-footer Light Gray Headline / Button section
 * 3. Main Footer site links over light gray background
 */
const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = {
    caracteristiques: [
      { name: "Postuler automatiquement", href: "/fr/autoapply" },
      { name: "Postuler en un clic", href: "/fr/manual" },
      { name: "Organisez votre recherche", href: "/fr/job-application-tracker" },
      { name: "Emails dynamiques", href: "/fr/templates" },
      { name: "Améliorations du CV", href: "/fr/stats" },
      { name: "Exclure les entreprises", href: "/fr/exclude" },
      { name: "Agrégateur d'Emplois", href: "/fr/job-posting-aggregator" },
      { name: "Correspondance d'Emplois", href: "/fr/matching" },
      { name: "Filtrage d'Emplois", href: "/fr/job-filtering" },
      { name: "Recherche d'Emails", href: "/fr/enrichment" },
      { name: "Extension LinkedIn Apply", href: "/fr/linkedin-auto-apply" },
      { name: "Réponses IA", href: "/fr/ai-question-answering" },
      { name: "Vérificateur de CV IA", href: "/fr/ai-cv-checker" },
      { name: "Générateur de Lettres IA", href: "https://blog.loopcv.pro/ai-cover-letter-generator/" },
      { name: "AI CV Builder", href: "/fr/ai-cv-builder" },
      { name: "Entretien Simulé IA", href: "/fr/ai-mock-interview" },
    ],
    nosClients: [
      { name: "Demandeurs d'emploi", href: "/fr/jobseekers" },
      { name: "Bootcamps", href: "/fr/bootcamps" },
      { name: "Universités", href: "/fr/universities" },
      { name: "Recruteurs", href: "/fr/recruiter" },
      { name: "Agences", href: "/fr/foragencies" },
      { name: "Développeurs (API)", href: "/fr/developers" },
      { name: "Conseillers d'orientation professionnelle", href: "/fr/career-advisors" },
      { name: "Rédacteurs de CV", href: "/fr/resume-writers" },
    ],
    entreprise: [
      { name: "A propos", href: "/fr/about" },
      { name: "Carrières", href: "/fr/careers" },
      { name: "Blog", href: "https://blog.loopcv.pro" },
      { name: "Tarification", href: "/fr/pricing" },
    ],
    liensUtiles: [
      { name: "Programme d'affiliation", href: "/fr/affiliate" },
      { name: "Contactez-nous", href: "/fr/contact" },
      { name: "Marque blanche", href: "/fr/whitelabel" },
      { name: "Customer Stories", href: "/fr/stories" },
      { name: "Lettres de motivation", href: "/fr/cover-letter" },
      { name: "Modèles CV", href: "/fr/resume-templates" },
      { name: "Réduction Étudiant", href: "/fr/student-discount" },
      { name: "Emplois Marketing", href: "/fr/marketing-jobs" },
      { name: "Emplois Analyste Données", href: "/fr/data-analyst-jobs" },
    ]
  };

  return (
    <footer className="w-full">
      {/* 1. Community Black Banner CTA */}
      <section className="bg-black py-16">
        <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white max-w-2xl leading-tight">
            Rejoignez la communauté FirstResume. Trouvez votre emploi 3 fois plus vite.
          </h2>
          <div className="flex-shrink-0">
            <a 
              href="https://app.loopcv.pro/signup" 
              className="bg-[#AAB4C4] hover:bg-[#99A6B8] text-black px-8 py-4 rounded-md font-semibold transition-all duration-200"
            >
              Inscrivez-vous
            </a>
          </div>
        </div>
      </section>

      {/* 2. Pre-footer Section - "FirstResume vous aide à trouver un emploi plus vite" */}
      <section className="bg-[#E9ECEF] pt-[100px] pb-[60px] relative">
        {/* Simple Scroll to top button centered between sections in original UI */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
          <button 
            onClick={scrollToTop}
            className="w-12 h-12 bg-[#AAB4C4] rounded-full flex items-center justify-center text-white shadow-md hover:bg-[#8e99a8] transition-colors"
          >
            <ArrowUp size={24} />
          </button>
        </div>

        <div className="container mx-auto px-6 text-center">
          <h2 className="text-[36px] md:text-[42px] font-bold text-black mb-10 max-w-3xl mx-auto leading-tight">
            FirstResume vous aide <span className="relative inline-block px-2">à<svg className="absolute -bottom-1 left-0 w-full h-2 text-black" preserveAspectRatio="none" viewBox="0 0 100 20"><path d="M0,10 Q50,20 100,10" fill="none" stroke="currentColor" strokeWidth="3" /></svg></span> trouver un emploi plus vite
          </h2>
          <div className="flex justify-center">
            <a 
              href="https://app.loopcv.pro/signup" 
              className="btn-primary flex items-center gap-2 group"
            >
              Rejoignez la communauté FirstResume
              <svg 
                className="w-5 h-5 transition-transform group-hover:translate-x-1" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* 3. Main Footer Body */}
      <section className="bg-[#E9ECEF] border-t border-[#DDE2E6] pb-20">
        <div className="container mx-auto px-6 pt-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            
            {/* Logo/Info Column */}
            <div className="lg:col-span-3 space-y-6">
              <div className="mb-6">
                <Image 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-loopcv-pro/assets/images/loopcv-new-logo-footer-7.png"
                  alt="FirstResume Logo"
                  width={150}
                  height={45}
                  className="grayscale brightness-0"
                />
              </div>
              <p className="text-[#555555] text-[18px] leading-relaxed">
                Automatisez votre recherche d'emploi dès aujourd'hui. Ne manquez jamais une opportunité
              </p>
              <div className="text-[#555555] text-[16px]">
                24 Eleftheriou Venizelou, 54624, Thessaloniki, Greece
              </div>
              <div className="flex flex-col gap-2">
                <a href="/fr/terms" className="text-[#000000] font-medium hover:underline text-[16px]">Termes et conditions</a>
                <a href="/fr/privacy" className="text-[#000000] font-medium hover:underline text-[16px]">Confidentialité</a>
              </div>
            </div>

            {/* Caractéristiques Column */}
            <div className="lg:col-span-3">
              <h3 className="text-[18px] font-bold text-black mb-6">Caractéristiques</h3>
              <ul className="space-y-3">
                {footerLinks.caracteristiques.map((link, idx) => (
                  <li key={idx}>
                    <a href={link.href} className="text-[#555555] hover:text-black transition-colors text-[16px]">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Nos clients Column */}
            <div className="lg:col-span-2">
              <h3 className="text-[18px] font-bold text-black mb-6">Nos clients</h3>
              <ul className="space-y-3">
                {footerLinks.nosClients.map((link, idx) => (
                  <li key={idx}>
                    <a href={link.href} className="text-[#555555] hover:text-black transition-colors text-[16px]">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Entreprise Column */}
            <div className="lg:col-span-1">
              <h3 className="text-[18px] font-bold text-black mb-6">Entreprise</h3>
              <ul className="space-y-3">
                {footerLinks.entreprise.map((link, idx) => (
                  <li key={idx}>
                    <a href={link.href} className="text-[#555555] hover:text-black transition-colors text-[16px]">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Liens utiles Column */}
            <div className="lg:col-span-3">
              <h3 className="text-[18px] font-bold text-black mb-6">Liens utiles</h3>
              <ul className="space-y-3 mb-10">
                {footerLinks.liensUtiles.map((link, idx) => (
                  <li key={idx}>
                    <a href={link.href} className="text-[#555555] hover:text-black transition-colors text-[16px]">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>

              {/* Social Icons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <a href="#" className="p-2 bg-transparent hover:bg-gray-200 rounded transition-colors" aria-label="LinkedIn">
                  <Linkedin className="w-5 h-5 text-black" />
                </a>
                <a href="#" className="p-2 bg-transparent hover:bg-gray-200 rounded transition-colors" aria-label="Facebook">
                  <Facebook className="w-5 h-5 text-black" />
                </a>
                <a href="#" className="p-2 bg-transparent hover:bg-gray-200 rounded transition-colors" aria-label="Instagram">
                  <Instagram className="w-5 h-5 text-black" />
                </a>
                <a href="#" className="p-2 bg-transparent hover:bg-gray-200 rounded transition-colors" aria-label="Twitter">
                  <Twitter className="w-5 h-5 text-black" />
                </a>
                <a href="#" className="p-2 bg-transparent hover:bg-gray-200 rounded transition-colors" aria-label="Discord">
                  <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.294a.077.077 0 0 1 .08-.01c3.927 1.793 8.18 1.793 12.061 0a.077.077 0 0 1 .081.01c.12.102.246.2.372.294a.077.077 0 0 1-.007.128 12.933 12.933 0 0 1-1.873.892.076.076 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993.02.027.056.037.085.029a19.842 19.842 0 0 0 6.002-3.03.077.077 0 0 0 .032-.057c.48-5.22-.84-9.73-3.19-13.66a.066.066 0 0 0-.033-.027zM8.02 15.33c-1.18 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.419 0 1.334-.956 2.419-2.157 2.419zm7.975 0c-1.18 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.419 0 1.334-.946 2.419-2.157 2.419z"/>
                  </svg>
                </a>
                <a href="#" className="p-2 bg-transparent hover:bg-gray-200 rounded transition-colors" aria-label="YouTube">
                  <Youtube className="w-5 h-5 text-black" />
                </a>
                <a href="#" className="p-2 bg-transparent hover:bg-gray-200 rounded transition-colors" aria-label="TikTok">
                  <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.86-.6-4.12-1.31a6.417 6.417 0 0 1-1.87-1.51c-.02 2.52-.02 5.04-.03 7.56a7.229 7.229 0 0 1-1.17 3.86c-1.24 1.9-3.48 3.16-5.74 3.19-2.48.06-4.99-1.04-6.42-3.04-1.85-2.46-2-6.04-.37-8.68 1.39-2.29 4.09-3.64 6.78-3.32.03 1.4.03 2.79.05 4.19-.88-.23-1.88-.13-2.63.42-.91.64-1.33 1.83-1.05 2.9.22 1.05 1.16 1.82 2.23 1.88 1.22.1 2.42-.58 2.87-1.72.16-.41.22-.85.21-1.28.01-4.73.01-9.46.01-14.19z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </footer>
  );
};

export default Footer;