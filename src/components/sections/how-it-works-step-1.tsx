import React from 'react';
import Image from 'next/image';

/**
 * HowItWorksStep1 Component
 * 
 * This component clones the first alternating section of the "how it works" part of the page.
 * Features:
 * - Alternating layout (Text Left, Image Right)
 * - Heading: "Upload Your CV with one click"
 * - Responsive container with Bootstrap-style grid
 * - Accurate spacing and typography based on computed styles
 */

export default function HowItWorksStep1() {
  return (
    <section className="section is-sm section-about py-[100px] bg-white">
      <div className="container mx-auto max-w-[1140px] px-[1.5rem]">
        <div className="flex flex-wrap items-center">
          {/* Text Column */}
          <div className="w-full lg:w-1/2 order-2 lg:order-1 mt-8 lg:mt-0">
            <div className="section-head mb-0 list-wrap pr-0 lg:pr-[30px]">
              <h2 
                className="title section-title text-[#000000] font-bold leading-[1.3] mb-[24px]"
                style={{ fontSize: '36px' }}
              >
                Upload Your CV with one click
              </h2>
              <p 
                className="section-desc text-[#4a5568] font-normal leading-[1.6]"
                style={{ fontSize: '18px' }}
              >
                Boost your job prospects by uploading your CV into our AI CV checker for instant, automated feedback and optimization.
              </p>
            </div>
          </div>

          {/* Image Column */}
          <div className="w-full lg:w-1/2 order-1 lg:order-2 mb-[20px] lg:mb-0">
            <div className="flex justify-center lg:justify-end">
              <div 
                className="relative overflow-hidden rounded-[12px]"
                style={{ 
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
                  border: '1px solid #e9ecef'
                }}
              >
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-loopcv-pro/assets/images/cvchecker1-3.webp"
                  alt="upload your cv"
                  width={540}
                  height={334}
                  className="w-full h-auto block"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}