import React from 'react';
import Image from 'next/image';

/**
 * Step1Template Component
 * 
 * Clones the "Choose Your Template" section with pixel-perfect accuracy.
 * Features a two-column layout:
 * - Left: Description and "Start today" button.
 * - Right: Preview image of the template selection interface.
 */
const Step1Template: React.FC = () => {
  return (
    <section 
      className="section section-about py-[80px] sm:py-[100px]" 
      style={{ backgroundColor: 'rgba(0, 0, 0, 0)' }}
    >
      <div className="container mx-auto px-[30px] max-w-[1200px]">
        <div className="flex flex-wrap items-center">
          {/* Image Column - On mobile (sm) it appears first due to order-0, then swaps for desktop */}
          <div className="w-full lg:w-1/2 order-0 lg:order-1 mb-[20px] lg:mb-0">
            <div className="flex justify-center lg:justify-end">
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-loopcv-pro/assets/images/chooseTemplate-3.png" 
                alt="choose your template" 
                width={570} 
                height={350}
                className="rounded-[12px] shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-[#DFE6ED] max-w-full h-auto"
                priority
              />
            </div>
          </div>

          {/* Text Column */}
          <div className="w-full lg:w-1/2 order-1 lg:order-0">
            <div className="section-head mb-0 lg:pr-[40px]">
              <h2 
                className="section-title text-[28px] sm:text-[36px] font-bold leading-[1.2] mb-[20px] text-black"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Choose Your Template
              </h2>
              <p 
                className="section-desc text-[18px] font-normal leading-[1.6] text-[#4A4A4A] mb-[24px]"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Pick from a variety of professional and modern resume templates that suit your industry and experience level.
              </p>
              <a 
                href="https://app.loopcv.pro/signup?lp_source=ai-cv-builder-landing-page" 
                className="inline-flex items-center justify-center bg-black hover:bg-[#1A1A1A] text-white font-semibold text-[16px] py-[12px] px-[24px] rounded-[5px] transition-colors duration-300 ease-in-out cursor-pointer no-underline"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Start today
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Step1Template;