import React from 'react';
import { Rocket } from 'lucide-react';

const FeaturesIntro: React.FC = () => {
  return (
    <section className="section-padding bg-white overflow-hidden">
      <div className="container">
        <div className="flex flex-col lg:flex-row items-center gap-[30px]">
          {/* Left Column Content */}
          <div className="w-full lg:w-7/12">
            <div className="max-w-[650px]">
              <h5 className="text-[14px] font-medium text-[#555555] mb-4 tracking-normal">
                Sérieusement, il n&apos;y a aucun outil comme Loopcv
              </h5>
              
              <h2 className="text-[36px] md:text-[42px] font-extrabold leading-[1.2] text-black mb-10 tracking-[-0.02em]">
                La Première Plateforme D&apos;automatisation De La <br className="hidden md:block" />
                Recherche D&apos;emploi De Bout En Bout
              </h2>
              
              <div className="space-y-0 text-black">
                <div className="status-list-item flex items-start gap-4 py-4 border-t border-[#e2e8f0]">
                  <span className="status-number text-[16px] font-medium text-[#555555] underline whitespace-nowrap pt-1">
                    01
                  </span>
                  <span className="text-[18px] font-medium">Matchez avec des centaines d&apos;emplois</span>
                </div>
                
                <div className="status-list-item flex items-start gap-4 py-4 border-t border-[#e2e8f0]">
                  <span className="status-number text-[16px] font-medium text-[#555555] underline whitespace-nowrap pt-1">
                    02
                  </span>
                  <span className="text-[18px] font-medium">Postulez automatiquement à des emplois</span>
                </div>
                
                <div className="status-list-item flex items-start gap-4 py-4 border-t border-[#e2e8f0]">
                  <span className="status-number text-[16px] font-medium text-[#555555] underline whitespace-nowrap pt-1">
                    03
                  </span>
                  <span className="text-[18px] font-medium">Obtenez des statistiques et améliorez votre CV</span>
                </div>
              </div>
              
              <div className="mt-10">
                <a 
                  href="https://app.loopcv.pro/signup" 
                  className="inline-flex items-center justify-center px-8 py-[14px] border border-black rounded-[8px] font-semibold text-black transition-all hover:bg-black hover:text-white text-[16px]"
                >
                  Commencez aujourd&apos;hui
                </a>
              </div>
            </div>
          </div>

          {/* Right Column Featured Card */}
          <div className="w-full lg:w-5/12 mt-12 lg:mt-0">
            <div className="bg-white rounded-[12px] p-8 md:p-10 border border-[#e2e8f0] shadow-[0_10px_30px_rgba(0,0,0,0.05)] max-w-[450px] mx-auto lg:ml-auto">
              <div className="w-12 h-12 mb-6 text-black flex items-center justify-center">
                <Rocket size={44} strokeWidth={2.5} className="transform rotate-[-45deg]" />
              </div>
              
              <h3 className="text-[22px] md:text-[24px] font-bold text-black leading-[1.3] mb-4">
                Des applications automatisées comme jamais auparavant
              </h3>
              
              <p className="text-[16px] text-[#555555] leading-[1.6] mb-0">
                Loopcv saisit vos données personnelles, télécharge votre CV et clique sur le bouton &quot;Envoyer&quot; en votre nom.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesIntro;