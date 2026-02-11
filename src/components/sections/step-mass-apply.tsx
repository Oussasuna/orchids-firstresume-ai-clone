import React from 'react';
import Image from 'next/image';

/**
 * StepMassApply Component
 * This component clones the third step of the "How it works" section.
 * It features text and a CTA button on the left, and a screenshot on the right.
 * 
 * Theme: Light
 * Design Instructions: Clone the third step "Activez Mass Apply pour plus de candidatures"
 */

const StepMassApply: React.FC = () => {
  return (
    <section className="section section-about py-[100px] bg-white">
      <div className="container px-6 mx-auto max-w-[1200px]">
        <div className="flex flex-col lg:flex-row items-center gap-[30px]">
          
          {/* Content Column (Appears left on desktop, second on mobile) */}
          <div className="w-full lg:w-1/2 order-1 lg:order-0">
            <div className="max-w-[540px]">
              <h2 className="text-[36px] lg:text-[42px] font-bold leading-[1.2] text-black mb-4 tracking-[-0.02em]">
                Activez Mass Apply pour plus de candidatures
              </h2>
              <p className="text-[18px] leading-[1.6] text-[#555555] mb-8">
                Pour augmenter l&apos;automatisation, activez la fonction Mass Apply dans FirstResume. 
                Cela permet au système d&apos;envoyer plus de candidatures automatiquement, 
                augmentant ainsi vos chances d&apos;obtenir des entretiens plus rapidement.
              </p>
              <a 
                href="https://app.loopcv.pro/signup?lp_source=autoapply-landing-page" 
                className="inline-flex items-center justify-center bg-black text-white px-8 py-3.5 rounded-[8px] font-semibold text-[16px] transition-all duration-200 hover:shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] hover:opacity-90 cursor-pointer"
              >
                Commencez aujourd’hui
              </a>
            </div>
          </div>

          {/* Image Column (Appears right on desktop, first on mobile) */}
          <div className="w-full lg:w-1/2 order-0 lg:order-1 mb-10 lg:mb-0">
            <div className="relative rounded-[12px] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-[#E2E8F0]">
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-loopcv-pro/assets/images/autoapply3-5.webp" 
                alt="mass apply button highlight" 
                width={600}
                height={400}
                className="w-full h-auto object-cover block"
                priority
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default StepMassApply;