import React from 'react';
import Image from 'next/image';

/**
 * HowItWorksStep3 Component: Clones the "AI Recommends, You Improve!" section.
 * Targeted Section: Left Text / Right Image (AI Recommendations)
 * Image source: https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-loopcv-pro/assets/images/cvchecker3-5.webp
 */

const HowItWorksStep3: React.FC = () => {
  return (
    <section className="section is-sm section-about pt-0 py-[100px]">
      <div className="container mx-auto px-6 max-w-[1140px]">
        <div className="flex flex-col lg:flex-row items-center gap-[30px]">
          {/* Left Column: Text Content */}
          <div className="w-full lg:w-1/2 order-2 lg:order-1">
            <div className="section-head mb-0 list-wrap">
              <h2 
                className="title section-title text-[36px] font-bold leading-[1.3] mb-6 text-[#000000]"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                AI Recommends, You Improve!
              </h2>
              <p 
                className="section-desc text-[18px] font-normal leading-[1.6] text-[#4a5568]"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Loopcv&apos;s AI CV checker delivers targeted recommendations to optimize your resume for ATS compatibility and boost your chances of landing interviews!
              </p>
            </div>
          </div>

          {/* Right Column: Image Screenshot */}
          <div className="w-full lg:w-1/2 order-1 lg:order-2 mb-[20px] lg:mb-0">
            <div className="relative">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-loopcv-pro/assets/images/cvchecker3-5.webp"
                alt="AI recommendations"
                width={550}
                height={380}
                className="screen w-full h-auto rounded-[12px] shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-[#e9ecef]"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksStep3;