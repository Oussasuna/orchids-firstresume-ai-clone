import React from 'react';

const CTABlackSection: React.FC = () => {
  return (
    <section className="bg-black py-[80px] md:py-[100px] text-white">
      <div className="container mx-auto px-6 max-w-[1140px]">
        <div className="flex flex-col items-center text-center">
          {/* Heading */}
          <h2 className="text-[28px] md:text-[36px] font-bold leading-[1.3] mb-6 max-w-[800px] text-white">
            Pas encore convaincu ? Commencez avec un compte gratuit !
          </h2>

          {/* Description */}
          <p className="text-[16px] md:text-[18px] leading-[1.6] mb-10 max-w-[850px] text-white opacity-90">
            Les utilisateurs de Loopcv obtiennent en moyenne 50 % plus d’entretiens et économisent 10 heures par semaine.
            <br className="hidden md:block" />
            Commencez à automatiser votre recherche d’emploi dès aujourd’hui.
          </p>

          {/* CTA Button */}
          <div className="mb-6">
            <a
              href="https://app.loopcv.pro/signup"
              className="inline-block bg-[#98a2b3] hover:bg-[#8691a3] text-black font-semibold text-[16px] px-[32px] py-[14px] rounded-[8px] transition-colors duration-200"
            >
              Commencez l’essai gratuit
            </a>
          </div>

          {/* Disclaimer */}
          <p className="text-[14px] font-normal leading-[1.5] text-white opacity-80">
            Aucune carte de crédit requise
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTABlackSection;