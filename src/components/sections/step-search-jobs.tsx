import React from 'react';
import Image from 'next/image';

/**
 * StepSearchJobs Section
 * 
 * This component clones the alternating "Loop commence à rechercher des emplois" section.
 * It features a 50/50 split layout with a screenshot on the left and text content on the right.
 * Primary guidance: Design Instructions, HTML Structure, and High Level Design.
 */

const StepSearchJobs: React.FC = () => {
  return (
    <section className="bg-white py-[100px] md:py-[100px] overflow-hidden">
      <div className="container mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col lg:flex-row items-center gap-[30px] lg:gap-[60px]">
          
          {/* Left Column: Screenshot */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[540px]">
              <div 
                className="rounded-[12px] border border-[#e2e8f0] shadow-[0_10px_30px_rgba(0,0,0,0.05)] overflow-hidden transition-transform duration-300 hover:scale-[1.01]"
              >
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-loopcv-pro/assets/images/autoapply2-4.webp"
                  alt="jobs matched dashboard"
                  width={600}
                  height={400}
                  className="w-full h-auto block"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Right Column: Description Text */}
          <div className="w-full lg:w-1/2">
            <div className="max-w-[540px]">
              <h2 className="text-[36px] md:text-[42px] font-bold text-black leading-[1.2] mb-6 tracking-[-0.02em]">
                Loop commence à rechercher des emplois
              </h2>
              
              <p className="text-[18px] leading-[1.6] text-[#555555] mb-8 font-normal">
                Une fois votre loop configurée, Loopcv commencera à rechercher des offres d'emploi correspondant à vos critères. Il analyse plusieurs plateformes d'emploi pour s'assurer que vous recevez des opportunités pertinentes adaptées à vos préférences.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <a 
                  href="https://app.loopcv.pro/signup?lp_source=autoapply-landing-page"
                  className="inline-flex items-center justify-center bg-black text-white text-[16px] font-semibold px-[32px] py-[14px] rounded-[8px] transition-all duration-200 hover:opacity-90 hover:shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] cursor-pointer"
                >
                  Commencez aujourd’hui
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default StepSearchJobs;