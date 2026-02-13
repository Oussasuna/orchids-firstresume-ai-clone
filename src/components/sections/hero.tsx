import React from 'react';
import Image from 'next/image';

export default function HeroSection() {
  const heroAsset = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-loopcv-pro/assets/images/ai-cv-builder-2.webp";

  return (
    <header className="header has-style6 bg-[#F4F7F9] pt-[60px] pb-[60px] md:pt-[80px] md:pb-[80px]" data-v-42241e43="">
      <div className="container mx-auto px-[30px] max-w-[1200px]" data-v-42241e43="">
        <div className="header-wrap" data-v-42241e43="">
          <div className="row flex flex-col lg:flex-row items-center" data-v-42241e43="">
            {/* Text Content Column */}
            <div className="col-lg-6 w-full lg:w-1/2 mb-[40px] lg:mb-0" data-v-42241e43="">
              <h1 
                className="header-title text-[40px] md:text-[56px] font-extrabold text-black leading-[1.1] mb-[24px] tracking-[-0.02em]" 
                data-aos="fade-up" 
                data-aos-delay="500" 
                data-v-42241e43=""
              >
                AI CV Builder that helps you get hired at the top companies
              </h1>
              
              <p 
                className="header-desc text-[18px] text-[#4A4A4A] leading-[1.6] mb-[24px]" 
                data-v-42241e43=""
              >
                Professionally designed templates, AI features, and a fully automated platform optimized for job applications that beat applicant tracking systems (ATS).
              </p>
              
              <div className="header-desc" data-v-42241e43="">
                <a 
                  href="https://app.loopcv.pro/" 
                  className="btn btn-primary bg-black text-white px-[24px] py-[12px] rounded-[5px] font-semibold text-[16px] inline-flex items-center justify-center transition-colors duration-300 hover:bg-[#1A1A1A] cursor-pointer border-none" 
                  data-v-42241e43=""
                >
                  Sign up for free
                </a>
              </div>
            </div>

            {/* Illustration Column */}
            <div className="col-lg-6 w-full lg:w-1/2 flex justify-center lg:justify-end" data-v-42241e43="">
              <div className="header-img relative mb-6 mt-2 max-w-full" data-v-42241e43="">
                <Image 
                  src={heroAsset} 
                  alt="resume builder image" 
                  width={600}
                  height={450}
                  priority
                  className="rounded-[12px] shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-[#DFE6ED] object-contain"
                  data-aos="fade-left"
                  data-aos-delay="700"
                  data-v-42241e43=""
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}