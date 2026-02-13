import React from 'react';
import Image from 'next/image';

/**
 * Hero Section Component
 * Cloned based on design instructions: centered H1 about AI question answering,
 * descriptive paragraph, primary CTA button, and a large product screenshot 
 * on a light-patterned background.
 */
const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-white pt-[100px] pb-0">
      {/* Decorative Background Pattern */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10 10 Q 50 10, 50 50 T 90 90' stroke='%23e8ebf0' fill='transparent' stroke-width='1'/%3E%3C/svg%3E")`,
          backgroundSize: '400px 400px',
        }}
      />

      <div className="container relative z-10">
        <div className="flex flex-col items-center text-center max-w-[1140px] mx-auto px-[15px]">
          {/* Main Heading */}
          <h1 
            data-aos="fade-up" 
            data-aos-delay="500"
            className="text-[48px] md:text-[56px] font-bold leading-[1.1] tracking-[-0.02em] text-[#000000] mb-[24px] max-w-[900px]"
          >
            Automate Question answering in job applications using AI.
          </h1>

          {/* Description Paragraph */}
          <div className="flex justify-center mb-[30px]">
            <p 
              className="text-[18px] leading-[1.6] text-[#4a4a4a] max-w-[800px]"
            >
              User our ⚡ ΑΙ question answering feature to automatically generate answers to company&apos;s questions based on your resume, past answers and similar questions.
            </p>
          </div>

          {/* Primary CTA Button */}
          <a
            href="https://app.loopcv.pro/signup"
            data-aos="fade-up"
            data-aos-delay="700"
            className="inline-flex items-center justify-center bg-[#000000] text-white px-[24px] py-[12px] rounded-[4px] font-semibold text-[15px] transition-opacity hover:opacity-85 mb-[60px]"
          >
            Let&apos;s Get Started your automatic job applications!
            <svg 
              className="ml-2 w-4 h-4" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>

        {/* Product Screenshot / Mockup Container */}
        <div className="relative flex justify-center w-full">
          {/* Background block for image overlap effect */}
          <div className="absolute bottom-0 w-full h-[50%] bg-[#f8fafc] -z-10" />
          
          <div className="w-full flex justify-center px-[15px]">
            <div className="relative w-full max-w-[900px] shadow-[0_20px_50px_rgba(0,0,0,0.1)] rounded-[8px] overflow-hidden bg-white">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-loopcv-pro/assets/images/answering-2.webp"
                alt="AI question answering dashboard interface"
                width={1200}
                height={675}
                className="w-full h-auto object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {/* Secondary Info Bar (Part of the hero flow) */}
      <div className="w-full bg-white border-t border-[#e8ebf0] py-[40px] mt-0 shadow-sm relative z-20">
        <div className="container px-[15px]">
          <h3 className="text-center text-[20px] font-semibold text-[#000000]">
            Not sure how to use our AI answering automation?{' '}
            <a href="/contact" className="underline hover:text-[#4a4a4a] transition-colors">
              Contact our team to learn more.
            </a>
          </h3>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;