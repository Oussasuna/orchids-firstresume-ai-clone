import React from 'react';
import Image from 'next/image';

/**
 * Hero Section
 * 
 * Features a large centered headline, description, primary CTA, 
 * and a large centered screenshot overlaying a background shape.
 * 
 * Asset used: https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-loopcv-pro/assets/images/form-2.webp
 */

const HeroSection = () => {
  return (
    <section className="relative pt-[120px] pb-0 overflow-hidden bg-white">
      {/* Background patterns could be added here as absolute elements if visible in high-res screenshots */}
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center max-w-[1000px] mx-auto mb-[60px]">
          <h1 className="text-[48px] md:text-[56px] font-extrabold leading-[1.1] text-black mb-6 tracking-[-0.02em]">
            La première plateforme qui postule automatiquement en votre nom
          </h1>
          
          <p className="text-[18px] leading-[1.6] text-[#555555] max-w-[800px] mb-10">
            Définissez vos préférences en matière de recherche d'emploi à partir de notre tableau de bord, téléchargez votre CV et laissez-nous nous charger de trouver des emplois et de postuler en votre nom.
          </p>
          
          <a 
            href="https://app.loopcv.pro/signup" 
            className="btn-primary flex items-center gap-2 group"
          >
            Commençons
            <svg 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              className="transition-transform group-hover:translate-x-1"
            >
              <path d="M5 12h14m-7-7 7 7-7 7" />
            </svg>
          </a>
        </div>

        <div className="relative w-full max-w-[1000px] mx-auto">
          {/* Light gray background accent shape */}
          <div 
            className="absolute top-[40%] left-1/2 -translate-x-1/2 w-[110%] h-[60%] bg-[#AAB4C4] opacity-40 rounded-[20px] -z-10"
            style={{ filter: 'blur(2px)' }}
          />
          
          {/* Main Hero Image */}
          <div className="relative shadow-[0_20px_50px_rgba(0,0,0,0.1)] rounded-[12px] overflow-hidden bg-white border border-[#E2E8F0] transform transition-transform duration-700 hover:scale-[1.01]">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-loopcv-pro/assets/images/form-2.webp"
              alt="Automated job application form"
              width={1000}
              height={600}
              className="w-full h-auto object-cover"
              priority
            />
          </div>
        </div>
      </div>

      {/* Internal Summary Bar (Section Below Hero Visual) */}
      <div className="w-full mt-[-80px] pt-[120px] pb-[60px] bg-white">
        <div className="container mx-auto px-6">
          <div className="bg-white border border-[#E2E8F0] shadow-soft rounded-[12px] py-10 px-6 max-w-[1000px] mx-auto text-center">
            <div className="flex flex-col gap-4">
              <p className="text-[18px] text-[#555555] max-w-[700px] mx-auto mb-0">
                Nous remplissons automatiquement les formulaires de demande d'emploi avec vos données personnelles. 
              </p>
              <p className="text-[18px] text-[#555555] max-w-[700px] mx-auto mb-0 font-medium">
                Nous téléchargeons votre CV et nous cliquons sur le bouton &quot;Envoyer&quot;.
              </p>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .shadow-soft {
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
        }
        .btn-primary {
          background-color: #000000;
          color: #ffffff;
          border-radius: 8px;
          padding: 14px 32px;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
          cursor: pointer;
        }
        .btn-primary:hover {
          opacity: 0.9;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }
      `}</style>
    </section>
  );
};

export default HeroSection;