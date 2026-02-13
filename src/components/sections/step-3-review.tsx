import React from 'react';
import Image from 'next/image';

/**
 * Step3Review Component
 * 
 * This component clones the "Review and Edit" section of the AI CV Builder landing page.
 * It follows the Z-pattern layout with text on the left and a UI illustration on the right.
 * 
 * Assets used:
 * - https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-loopcv-pro/assets/images/finalized-5.png
 */

const Step3Review: React.FC = () => {
  return (
    <section 
      className="section is-sm section-about bg-white overflow-hidden py-[80px] lg:py-[100px]"
      style={{
        backgroundColor: '#FFFFFF',
      }}
    >
      <div className="container mx-auto px-[30px] max-w-[1200px]">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">
          
          {/* Text Content Column */}
          <div className="w-full lg:w-1/2 order-1 lg:order-0">
            <div className="section-head mb-0">
              <h2 
                className="section-title text-[#000000] font-sans font-bold leading-[1.2] mb-[20px]"
                style={{
                  fontSize: 'clamp(28px, 4vw, 36px)',
                  letterSpacing: '-0.01em'
                }}
              >
                Review and Edit
              </h2>
              <p 
                className="section-desc text-[#4A4A4A] font-sans font-normal leading-[1.6] mb-[40px]"
                style={{
                  fontSize: '18px'
                }}
              >
                Double-check your information for accuracy and clarity. Make sure everything looks great and reads smoothly.
              </p>
              <a 
                href="https://app.loopcv.pro/signup?lp_source=ai-cv-builder-landing-page" 
                className="btn-primary inline-flex items-center justify-center bg-black text-white px-[24px] py-[12px] rounded-[5px] font-semibold text-[16px] transition-colors duration-300 hover:bg-[#1A1A1A]"
              >
                Start today
              </a>
            </div>
          </div>

          {/* Image Column */}
          <div className="w-full lg:w-1/2 order-0 lg:order-1 mb-8 lg:mb-0">
            <div 
              className="relative group"
            >
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-loopcv-pro/assets/images/finalized-5.png"
                alt="Review and Edit Interface"
                width={570}
                height={400}
                className="ui-screenshot rounded-[12px] w-full h-auto object-cover"
                style={{
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)',
                  border: '1px solid #DFE6ED'
                }}
                priority
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Step3Review;