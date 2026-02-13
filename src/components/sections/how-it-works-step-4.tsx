import React from 'react';
import Image from 'next/image';

/**
 * HowItWorksStep4 component clones the final feature section of the AI CV Checker page.
 * Design Instructions: Clone the final feature step "Set Your Optimized CV as Default" 
 * with a screenshot of the CV management interface on the left and descriptive text on the right.
 */
const HowItWorksStep4: React.FC = () => {
  return (
    <section className="section is-sm section-about py-[100px]">
      <div className="container mx-auto px-6 max-w-[1140px]">
        <div className="flex flex-wrap items-center">
          {/* Left Column: Image Mockup */}
          <div className="w-full lg:w-1/2 mb-[20px] lg:mb-0 lg:pr-[15px]">
            <div className="relative">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-loopcv-pro/assets/images/cvchecker4-6.webp"
                alt="set as default your best resume"
                width={540}
                height={350}
                className="w-full h-auto rounded-[12px] shadow-[0_10px_30px_rgba(0,0,0,0.08)]"
              />
            </div>
          </div>

          {/* Right Column: Descriptive Text */}
          <div className="w-full lg:w-1/2 lg:pl-[15px]">
            <div className="section-head mb-0 list-wrap">
              <h2 className="title section-title text-[36px] font-bold leading-[1.3] text-[#000000] mb-[24px]">
                Set Your Optimized CV as Default
              </h2>
              <p className="section-desc text-[18px] font-normal leading-[1.6] text-[#4a5568]">
                Once your CV is optimized and scores high in our AI CV checker, set it as your default and let AI streamline your job applications effortlessly!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksStep4;