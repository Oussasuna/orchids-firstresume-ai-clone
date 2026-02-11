import React from 'react';

/**
 * CommunityCTA Component
 * 
 * A high-impact banner section with a solid black background, white text, 
 * and a light-gray CTA button.
 * 
 * Theme: Light (The banner is black by design for high contrast)
 */
const CommunityCTA: React.FC = () => {
  return (
    <section className="bg-banner-bg py-[80px] lg:py-[100px] overflow-hidden">
      <div className="container mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
          {/* Text Content */}
          <div className="max-w-[700px]">
            <h2 className="text-white font-sans text-[32px] md:text-[36px] lg:text-[42px] font-bold leading-[1.2] tracking-[-0.02em] m-0">
              Rejoignez la communauté Loopcv. Trouvez votre emploi 3 fois plus vite.
            </h2>
          </div>

          {/* CTA Button */}
          <div className="flex-shrink-0">
            <a
              href="https://app.loopcv.pro/signup"
              className="inline-flex items-center justify-center bg-[#aab4c4] hover:bg-[#99a5b8] text-[#000000] font-sans font-semibold text-[16px] px-[32px] py-[14px] rounded-[8px] transition-all duration-200 shadow-hard"
            >
              Inscrivez-vous
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunityCTA;