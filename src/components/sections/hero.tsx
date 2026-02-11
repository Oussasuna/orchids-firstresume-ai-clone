import React from 'react';
import Image from 'next/image';

const HeroSection = () => {
  return (
    <section className="bg-white overflow-hidden pt-[120px] pb-20 sm:pt-[140px]">
      <div className="container mx-auto px-6 max-w-[1200px]">
        {/* Upper Hero Content */}
        <div className="flex flex-col lg:flex-row items-center gap-12 mb-20">
          <div className="flex-1 text-center lg:text-left">
            {/* Small Blue Headline */}
            <p className="text-[#0099ff] font-semibold text-[14px] uppercase tracking-wider mb-6">
              #1 AI Career Tool for GenZ
            </p>
            
            {/* Main Title */}
            <h1 className="text-[#1a1a1a] text-[36px] sm:text-[48px] lg:text-[56px] font-extrabold leading-[1.1] tracking-[-0.02em] mb-6 max-w-[650px] mx-auto lg:mx-0">
              An AI resume builder that also automates entire job applications.
            </h1>
            
            {/* Subtext */}
            <p className="text-[#666666] text-[18px] leading-[1.6] mb-8 max-w-[550px] mx-auto lg:mx-0">
              Built for GenZ. FirstResume automates your entire job hunt with AI from job matching to interview prep.
            </p>
            
            {/* CTA's */}
            <div className="flex flex-col items-center lg:items-start gap-4">
              <a 
                href="https://app.firstresume.ai" 
                className="inline-block bg-[#000000] text-white text-[16px] font-bold px-8 py-4 rounded-full hover:bg-[#333333] transition-all transform hover:scale-[1.02] active:scale-[0.98]"
              >
                Land more interviews for free
              </a>
              <a 
                href="/academia" 
                className="text-[#0099ff] text-[14px] font-medium hover:underline flex items-center gap-1 mt-2"
              >
                Purchasing for your university? Click here
              </a>
            </div>
          </div>

          {/* Feature Illustration */}
          <div className="flex-1 w-full max-w-[664px]">
            <Image 
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/images/6847ec8aac8917cb3e155e77_FR_20Hero_20graphics_20wi-5.png"
              alt="Illustration of young professionals"
              width={664}
              height={450}
              priority
              className="w-full h-auto object-contain"
            />
          </div>
        </div>

        {/* Logo Cloud Section */}
        <div className="border-t border-[#e5e5e5] pt-12 pb-16">
          <div className="flex flex-col items-center">
            <span className="text-[#1a1a1a] text-[14px] font-bold uppercase tracking-widest mb-10 opacity-70">
              Users landed roles at
            </span>
            <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
              {/* Meta */}
              <Image src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/images/6712068cd4eb7cfa9918e11c_21-6.avif" alt="Meta" width={120} height={32} className="h-6 w-auto" />
              {/* Google - using a placeholder if specific not in list, but checking assets... */}
              <Image src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/images/6712068b4638397708f6c5a0_20-7.avif" alt="Google" width={100} height={32} className="h-7 w-auto" />
              {/* Amazon */}
              <Image src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/images/6712068c54d454dde3645a61_16-8.avif" alt="Amazon" width={110} height={32} className="h-8 w-auto" />
              {/* Nike - 6712068cd06a7d714fa435ef_19-9.avif */}
              <Image src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/images/6712068cd06a7d714fa435ef_19-9.avif" alt="Nike" width={90} height={32} className="h-7 w-auto" />
              {/* United Nations */}
              <Image src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/images/6712068c6660edcb3f6dc1bb_10-10.avif" alt="United Nations" width={130} height={32} className="h-9 w-auto" />
              {/* Tesla/Logo 11 */}
              <Image src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/images/6712068c6dd97695b9d4e4ed_11-11.avif" alt="Company Logo" width={80} height={32} className="h-7 w-auto" />
              {/* BCG/Logo 6 */}
              <Image src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/images/6712068bffe98b5b3e0667eb_6-12.avif" alt="BCG" width={100} height={32} className="h-6 w-auto" />
            </div>
          </div>
        </div>

        {/* Video Section */}
        <div className="max-w-[1000px] mx-auto rounded-[24px] overflow-hidden shadow-2xl relative bg-black aspect-video">
          <iframe 
            src="https://www.youtube.com/embed/8yV0mpvU9uM?rel=0&controls=1&autoplay=1&mute=1&start=0" 
            title="FirstResume AI Demo"
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
            className="absolute top-0 left-0 w-full h-full"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;