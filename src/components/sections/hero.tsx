import React from 'react';
import Image from 'next/image';

/**
 * Hero component for the AI Mock Interview page.
 * Features: "Coming Soon" badge, H1 title, descriptive paragraph, and CTA button.
 * Includes absolute-positioned decorative background SVG shapes.
 */
export default function HeroSection() {
  return (
    <header className="relative w-full overflow-hidden bg-white pt-[60px] pb-[100px] md:pt-[80px] md:pb-[140px]">
      <div className="container relative mx-auto px-6 text-center">
        {/* Coming Soon Badge */}
        <div className="mb-4 flex justify-center">
          <div className="relative h-[80px] w-[120px] md:h-[100px] md:w-[150px]">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-loopcv-pro/assets/images/coming_soon-2.png"
              alt="Coming Soon"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Decorative SVG Elements - Absolute Positioned */}
        {/* Top Right Wave/Shape */}
        <div className="absolute right-[10%] top-[5%] hidden md:block">
          <svg width="40" height="20" viewBox="0 0 40 20" fill="none" xmlns="http://www.w3.org/2000/svg">
             <path d="M0 10C5 10 5 0 10 0C15 0 15 10 20 10C25 10 25 0 30 0C35 0 35 10 40 10" stroke="#4A90E2" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>
        
        {/* Blue Circle (Left) */}
        <div className="absolute left-[15%] top-[10%] hidden md:block h-6 w-6 rounded-full bg-[#4A90E2] opacity-80"></div>
        
        {/* Grid of Dots (Left) */}
        <div className="absolute left-[5%] top-[20%] hidden lg:block opacity-60">
          <div className="grid grid-cols-4 gap-2">
            {[...Array(16)].map((_, i) => (
              <div key={i} className="h-1.5 w-1.5 rounded-full bg-[#4A90E2]"></div>
            ))}
          </div>
        </div>

        {/* Pink Squiggle (Right Bottom) */}
        <div className="absolute right-[12%] bottom-[10%] hidden md:block">
           <svg width="60" height="40" viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 35C15 5 25 5 30 20C35 35 45 35 55 5" stroke="#FF6B9E" strokeWidth="6" strokeLinecap="round" />
           </svg>
        </div>

        {/* Main Content */}
        <div className="relative z-10 mx-auto max-w-[900px]">
          <h1 className="mb-6 text-[40px] font-extrabold leading-[1.2] tracking-tight text-black sm:text-[48px] md:text-[56px]">
            AI Mock Interview
          </h1>
          
          <p className="mx-auto mb-10 max-w-[800px] text-lg leading-[1.6] text-[#555555] sm:text-xl">
            Enhance your interview preparation with the AI Mock Interview, available directly in your Loopcv dashboard. 
            For every job match, you can instantly launch a simulated interview tailored to the role you are applying for. 
            Answer role-specific and behavioral questions, practice as many times as you need, and receive instant 
            feedback to refine your skills. With this feature, you build confidence, improve your responses, and 
            increase your chances of success in real interviews.
          </p>

          <div className="flex justify-center">
            <a
              href="https://app.loopcv.pro/signup?lp_source=ai-mock-interview-landing-page"
              className="inline-flex items-center justify-center rounded-[8px] bg-black px-[30px] py-[12px] text-base font-semibold text-white transition-opacity duration-200 hover:opacity-85"
            >
              Start today
            </a>
          </div>
        </div>

        {/* Floating Shapes Image Fallback/Context */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
           <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-loopcv-pro/assets/images/shapes-4.svg"
              alt="Background shapes"
              fill
              className="object-contain"
            />
        </div>
      </div>
    </header>
  );
}