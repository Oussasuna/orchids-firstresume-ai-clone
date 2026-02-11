import React from 'react';
import Image from 'next/image';

/**
 * StepVisualizeResults Component
 * Clones the final step "Filtrez et visualisez les emplois postulés"
 * Section 5 from the High Level Design (How it Works - Fourth Step)
 */
export default function StepVisualizeResults() {
  return (
    <section className="bg-white py-[100px] w-full">
      <div className="container mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col lg:flex-row items-center gap-[30px]">
          {/* Left Column: Image/Screen */}
          <div className="w-full lg:w-1/2 order-1 lg:order-1 mb-10 lg:mb-0">
            <div className="relative rounded-[12px] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-[#E2E8F0]">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-loopcv-pro/assets/images/autoapply4-6.webp"
                alt="all matches page"
                width={800}
                height={500}
                className="w-full h-auto object-cover"
                priority
              />
            </div>
          </div>

          {/* Right Column: Instructions & CTA */}
          <div className="w-full lg:w-1/2 order-2 lg:order-2">
            <div className="max-w-xl">
              <h2 className="text-[36px] md:text-[42px] font-bold leading-[1.2] text-[#000000] mb-6">
                Filtrez et visualisez les emplois postulés
              </h2>
              <p className="text-[18px] leading-[1.6] text-[#555555] mb-8">
                Accédez à la section 'Toutes les correspondances', appliquez les bons filtres et consultez les emplois pour lesquels Loopcv a postulé automatiquement. Cela vous permet de suivre vos candidatures et d'organiser efficacement votre recherche d'emploi.
              </p>
              <a 
                href="https://app.loopcv.pro/signup?lp_source=autoapply-landing-page" 
                className="inline-flex items-center justify-center bg-black text-white px-8 py-[14px] rounded-[8px] font-semibold text-[16px] transition-all duration-200 hover:opacity-90 hover:shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] cursor-pointer"
              >
                Commencez aujourd’hui
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}