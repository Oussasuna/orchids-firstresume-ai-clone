import React from 'react';
import Image from 'next/image';

/**
 * StepCreateLoop Component
 * 
 * Clones the "Créez une Loop et accédez aux automatisations" section with pixel perfect accuracy.
 * Features:
 * - 50/50 split layout (text left, dashboard screenshot right)
 * - Typography matching the design system (H2 bold, Inter font)
 * - Primary CTA button (solid black)
 * - Responsive behavior (stacks on small screens)
 */

const StepCreateLoop: React.FC = () => {
  return (
    <section className="section section-about py-[100px] bg-white">
      <div className="container max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-[30px]">
          {/* Image Column - On mobile order-0 to stay on top, on desktop order-lg-1 to be on right */}
          <div className="w-full lg:w-1/2 order-0 lg:order-1 mb-10 lg:mb-0">
            <div className="relative">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-loopcv-pro/assets/images/autoapply1-3.webp"
                alt="Créez une Loop et accédez aux automatisations Dashboard"
                width={570}
                height={350}
                className="w-full h-auto rounded-[12px] border border-[#e2e8f0] shadow-[0_10px_30px_rgba(0,0,0,0.05)] object-contain"
                priority
              />
            </div>
          </div>

          {/* Text Content Column */}
          <div className="w-full lg:w-1/2 order-1 lg:order-0">
            <div className="section-head max-w-[540px]">
              <h2 className="text-[36px] lg:text-[42px] font-bold leading-[1.2] tracking-[-0.02em] text-[#000000] mb-4">
                Créez une Loop et accédez aux automatisations
              </h2>
              <p className="text-[18px] leading-[1.6] text-[#555555] font-normal mb-8">
                Commencez par créer une nouvelle loop dans Loopcv. Suivez le processus de configuration jusqu'à la dernière étape, où vous pourrez accéder à l'onglet Automatisations. C'est ici que vous activerez la fonction Auto Apply.
              </p>
              <a
                href="https://app.loopcv.pro/signup?lp_source=autoapply-landing-page"
                className="inline-flex items-center justify-center bg-[#000000] text-[#ffffff] px-[32px] py-[14px] rounded-[8px] font-semibold text-[18px] transition-all duration-200 hover:opacity-90 hover:shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] cursor-pointer"
              >
                Commencez aujourd’hui
              </a>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        /* Local overrides if needed, but Tailwind handles most tokens from globals.css */
        .section-about {
          font-family: 'Inter', sans-serif;
        }
      `}</style>
    </section>
  );
};

export default StepCreateLoop;