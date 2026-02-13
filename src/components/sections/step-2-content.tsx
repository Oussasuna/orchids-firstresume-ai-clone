import React from 'react';
import Image from 'next/image';

const Step2Content = () => {
  return (
    <section className="section is-sm section-about py-[80px] lg:py-[100px] bg-transparent" data-v-42241e43="">
      <div className="container mx-auto max-w-[1200px] px-[30px]">
        <div className="row flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-0">
          {/* Left Column: Interface Screenshot */}
          <div className="w-full lg:w-1/2 mb-[20px] lg:mb-0">
            <div className="relative group">
              <img
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-loopcv-pro/assets/images/content-4.png"
                alt="customize your content"
                className="w-full h-auto rounded-[12px] shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-[#DFE6ED]"
                style={{
                  maxWidth: '100%',
                  display: 'block',
                }}
              />
            </div>
          </div>

          {/* Right Column: Detailed Text Content */}
          <div className="w-full lg:w-1/2 lg:pl-[60px]">
            <div className="section-head mb-0">
              <h2 className="text-[28px] lg:text-[36px] font-bold leading-[1.2] text-[#000000] mb-[20px]">
                Customize Your Content
              </h2>
              <p className="text-[18px] font-normal leading-[1.6] text-[#4A4A4A] mb-[24px]">
                Add your personal details, work experience, education, and skills. Use pre-written bullet points to save time and make your resume shine. Loopcv also gives you the ability to have a different CV for each job, dynamically adapting your resume using AI to match each job’s requirements.
              </p>
              <a
                href="https://app.loopcv.pro/signup?lp_source=ai-cv-builder-landing-page"
                className="inline-flex items-center justify-center bg-[#000000] text-[#FFFFFF] px-[24px] py-[12px] rounded-[5px] font-semibold text-[16px] transition-all duration-300 ease-in-out hover:bg-[#1A1A1A] cursor-pointer border-none"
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

export default Step2Content;