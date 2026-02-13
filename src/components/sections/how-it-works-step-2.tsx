import React from 'react';
import Image from 'next/image';

/**
 * HowItWorksStep2 Component
 * Clones the "Scan Your CV with AI" section with pixel-perfect accuracy.
 * Layout: Image on the left, Content on the right.
 */
export default function HowItWorksStep2() {
  return (
    <section className="section is-sm section-about py-[100px] bg-white">
      <div className="container mx-auto max-w-[1140px] px-6">
        <div className="flex flex-wrap items-center -mx-[15px]">
          {/* Image Column - Left Side */}
          <div className="w-full lg:w-1/2 px-[15px] mb-[20px] lg:mb-0">
            <div className="relative">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-loopcv-pro/assets/images/cvchecker2-4.webp"
                alt="cv scanner for ATS"
                width={540}
                height={360}
                className="w-full h-auto rounded-[12px] shadow-[0_10px_30px_rgba(0,0,0,0.08)] block align-middle"
                priority
              />
            </div>
          </div>

          {/* Content Column - Right Side */}
          <div className="w-full lg:w-1/2 px-[15px]">
            <div className="section-head mb-0 list-wrap">
              <h2 
                className="title section-title text-[#000000] font-bold text-[36px] leading-[1.3] mb-6"
                style={{ fontFamily: '"Inter", sans-serif' }}
              >
                Scan Your CV with AI
              </h2>
              <p 
                className="section-desc text-[#4a5568] font-normal text-[18px] leading-[1.6]"
                style={{ fontFamily: '"Inter", sans-serif' }}
              >
                Let Loopcv’s AI CV checker analyze your resume, ensuring it meets best practices and is fully optimized for ATS compatibility.
              </p>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .section.is-sm {
          padding-top: 100px;
          padding-bottom: 100px;
        }
        @media (max-width: 991px) {
          .mb-sm-20 {
            margin-bottom: 20px;
          }
        }
      `}</style>
    </section>
  );
}