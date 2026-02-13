import React from 'react';
import Image from 'next/image';

/**
 * Step4Download Component
 * 
 * Clones the "Download and Share" section of the Loopcv AI CV Builder landing page.
 * Features a 2-column layout with a screenshot on the left and descriptive text + CTA on the right.
 * 
 * Theme: light (consistent with #F4F7F9 background or white section blocks)
 */
const Step4Download: React.FC = () => {
  // Use the provided asset for the screenshot
  const screenshotUrl = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-loopcv-pro/assets/images/download-6.png";

  return (
    <section 
      className="section-spacing bg-transparent" 
      style={{ paddingTop: '80px', paddingBottom: '80px' }}
    >
      <div className="container mx-auto px-[30px] max-w-[1200px]">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          
          {/* Left Column: UI Screenshot */}
          <div className="w-full lg:w-1/2 mb-8 lg:mb-0">
            <div className="relative">
              <Image
                src={screenshotUrl}
                alt="Download and Share interface"
                width={570}
                height={380}
                className="w-full h-auto rounded-[12px] shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-[#DFE6ED]"
                priority
              />
            </div>
          </div>

          {/* Right Column: Content */}
          <div className="w-full lg:w-1/2">
            <div className="max-w-xl">
              <h2 
                className="mb-5 text-[#000000]"
                style={{
                  fontSize: 'clamp(28px, 4vw, 36px)',
                  fontWeight: 700,
                  lineHeight: '1.2'
                }}
              >
                Download and Share
              </h2>
              
              <p 
                className="mb-8 text-[#4A4A4A]"
                style={{
                  fontSize: '18px',
                  fontWeight: 400,
                  lineHeight: '1.6'
                }}
              >
                Export your resume in PDF format and start applying to jobs right away, 
                confident that you&apos;re making a great first impression.
              </p>

              <div>
                <a 
                  href="https://app.loopcv.pro/signup?lp_source=ai-cv-builder-landing-page" 
                  className="btn-primary inline-flex items-center justify-center bg-[#000000] text-[#FFFFFF] rounded-[5px]"
                  style={{
                    padding: '12px 24px',
                    fontWeight: 600,
                    fontSize: '16px',
                    transition: 'background-color 0.3s ease-in-out'
                  }}
                >
                  Start today
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

      <style jsx global>{`
        .btn-primary:hover {
          background-color: #1A1A1A;
        }
      `}</style>
    </section>
  );
};

export default Step4Download;