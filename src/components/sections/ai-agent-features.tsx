import React from 'react';
import Image from 'next/image';

const AiAgentFeatures = () => {
  return (
    <section className="bg-white py-[80px] md:py-[100px]">
      <div className="container mx-auto max-w-[1200px] px-6">
        {/* Header Section */}
        <div className="mb-12">
          <p className="text-[#0099FF] text-[14px] font-semibold mb-4 tracking-tight">
            Simply brilliant.
          </p>
          <h2 className="text-[32px] md:text-[42px] font-extrabold text-[#1A1A1A] leading-[1.2] mb-6 max-w-[800px]">
            More than a resume builder. <br className="hidden md:block" />
            An AI Job Hunt Agent.
          </h2>
          <p className="text-[#666666] text-[18px] leading-[1.6] max-w-[700px]">
            FirstResume is the most intelligent AI in the market that automates every step of your application while giving you personalised insights to maximise your chances with minimal effort.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Main Large Card: End-to-End Solution */}
          <div className="bg-[#F9F9F7] rounded-[12px] p-8 md:p-10 flex flex-col justify-between relative overflow-hidden">
            <div>
              <div className="mb-8">
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/images/6797515914ca99581c4b3516_FR_20end_20to_20end-25.avif"
                  alt="End-to-End Solution Icon"
                  width={64}
                  height={64}
                  className="mb-8"
                />
                <h3 className="text-[24px] font-bold text-[#1A1A1A] mb-4">End-to-End Solution.</h3>
                <p className="text-[#666666] text-[18px] leading-[1.6] mb-8">
                  Prepares everything you possibly need with your job application in a one-click streamline experience.
                </p>
                
                {/* Feature Tags */}
                <div className="flex flex-wrap gap-2 mb-10">
                  <span className="bg-white px-4 py-2 rounded-full text-[13px] font-semibold text-[#1A1A1A] border border-[#E5E5E5]">AI Resume Builder</span>
                  <span className="bg-white px-4 py-2 rounded-full text-[13px] font-semibold text-[#1A1A1A] border border-[#E5E5E5]">Cover Letter Generator</span>
                  <span className="bg-white px-4 py-2 rounded-full text-[13px] font-semibold text-[#1A1A1A] border border-[#E5E5E5]">Interview Preparation</span>
                  <span className="bg-white px-4 py-2 rounded-full text-[13px] font-semibold text-[#1A1A1A] border border-[#E5E5E5]">Compatibility Analysis</span>
                  <span className="bg-white px-4 py-2 rounded-full text-[13px] font-semibold text-[#1A1A1A] border border-[#E5E5E5]">AI Job Application Tracker</span>
                  <span className="bg-white px-4 py-2 rounded-full text-[13px] font-semibold text-[#1A1A1A] border border-[#E5E5E5]">and more ...</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <a 
                href="https://app.firstresume.ai" 
                className="bg-black text-white text-[16px] font-semibold px-8 py-4 rounded-full hover:opacity-90 transition-all w-full md:w-auto text-center z-10"
              >
                Experience the magic
              </a>
              <div className="relative w-full max-w-[348px] h-auto">
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/images/679739f127af4dee8301df1f_FR_20Toolbox-26.avif"
                  alt="Feature Illustration"
                  width={348}
                  height={150}
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          {/* Right Column Smaller Cards */}
          <div className="flex flex-col gap-8">
            {/* AI Job Application Tracker Card */}
            <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-8 flex flex-col md:flex-row gap-6 hover:shadow-soft transition-all duration-300">
              <div className="flex-1">
                <div className="text-[14px] text-[#FF4D00] font-bold mb-2 flex items-center gap-2">
                  <span className="bg-[#FF4D00] w-2 h-2 rounded-full"></span>
                  Stay organized, stay ahead
                </div>
                <h3 className="text-[22px] font-bold text-[#1A1A1A] mb-3">Zero-effort AI Job Application Tracker.</h3>
                <p className="text-[#666666] text-[15px] leading-[1.5] mb-4">
                  Best application tracker on the market that automatically organises key information from the job description with AI.
                </p>
                <ul className="space-y-2 mb-6 text-[14px] text-[#1A1A1A] font-medium">
                  <li className="flex items-start gap-2">
                    <span className="text-black mt-1">✦</span> No more manual data entry with spreadsheets
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-black mt-1">✦</span> Action checklist to help you stay ahead at every stage
                  </li>
                </ul>
                <a 
                  href="https://app.firstresume.ai" 
                  className="inline-block bg-black text-white text-[14px] font-semibold px-6 py-3 rounded-full hover:opacity-90 transition-all"
                >
                  Organize your job search
                </a>
              </div>
              <div className="flex-shrink-0 w-full md:w-[200px] h-[140px] relative rounded-lg overflow-hidden border border-[#E5E5E5]">
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/images/6881eedbc7f4e061c68a6911_20250724_FR_demo_applicat-30.png"
                  alt="Tracker UI Demo"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* AI Interview Prep Card */}
            <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-8 flex flex-col md:flex-row gap-6 hover:shadow-soft transition-all duration-300">
              <div className="flex-1">
                <div className="text-[14px] text-[#0099FF] font-bold mb-2 flex items-center gap-2">
                  <span className="bg-[#0099FF] w-2 h-2 rounded-full"></span>
                  Ace your interview with confidence
                </div>
                <h3 className="text-[22px] font-bold text-[#1A1A1A] mb-3">AI Interview Prep & Company Research.</h3>
                <p className="text-[#666666] text-[15px] leading-[1.5] mb-4">
                  Impress your interviewer by practicing AI predicted interview questions, concepts with automated company research.
                </p>
                <ul className="space-y-2 mb-6 text-[14px] text-[#1A1A1A] font-medium">
                  <li className="flex items-start gap-2">
                    <span className="text-black mt-1">✦</span> AI company research that shows motivation
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-black mt-1">✦</span> Recommended questions for you to ask
                  </li>
                </ul>
                <a 
                  href="https://app.firstresume.ai" 
                  className="inline-block bg-black text-white text-[14px] font-semibold px-6 py-3 rounded-full hover:opacity-90 transition-all"
                >
                  Create Your Perfect Application
                </a>
              </div>
              <div className="flex-shrink-0 w-full md:w-[200px] h-[140px] relative rounded-lg overflow-hidden border border-[#E5E5E5]">
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/images/6881eedc8d0ee7cdfc9bb599_20250724_FR_demo_resume_b-29.png"
                  alt="Interview Prep UI Demo"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Profile-Job Match Analysis Card */}
        <div className="bg-[#F9F9F7] rounded-[12px] p-8 md:p-12 border border-[#E5E5E5] flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1">
            <h3 className="text-[24px] font-bold text-[#1A1A1A] mb-4">Profile-Job Match Analysis</h3>
            <p className="text-[#666666] text-[18px] mb-8">
              Identify your strengths, weaknesses, and areas for improvement with a comprehensive analysis of how your profile matches any job requirements.
            </p>
            <div className="flex flex-wrap gap-x-8 gap-y-4 text-[15px] font-semibold text-[#1A1A1A]">
              <div className="flex items-center gap-2">
                <span className="text-[#22C55E] text-[20px]">✓</span> Skill Gap Identification
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#22C55E] text-[20px]">✓</span> Experience Optimization
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#22C55E] text-[20px]">✓</span> Personalised Improvement Tips
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-[12px] shadow-soft border border-[#E5E5E5] w-full md:w-[400px]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[14px] font-bold text-[#1A1A1A]">Compatibility Score</span>
              <span className="text-[24px] font-extrabold text-[#22C55E]">85%</span>
            </div>
            <div className="w-full bg-[#E5E5E5] h-3 rounded-full mb-6">
              <div className="bg-[#22C55E] h-3 rounded-full" style={{ width: '85%' }}></div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-[13px] font-medium">
                <span className="text-[#666666]">Skills</span>
                <span className="text-[#1A1A1A]">High Match</span>
              </div>
              <div className="flex justify-between text-[13px] font-medium">
                <span className="text-[#666666]">Experience</span>
                <span className="text-[#1A1A1A]">Medium Match</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AiAgentFeatures;