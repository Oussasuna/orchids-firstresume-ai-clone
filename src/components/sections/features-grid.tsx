import React from 'react';
import Image from 'next/image';

const features = [
  {
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/svgs/6707642933bad5f9eb835c84_10-6.svg",
    title: "AI-Powered Resume Optimization",
    description: "Create tailored, ATS-friendly resumes in seconds",
    linkText: "Learn more",
    linkHref: "#"
  },
  {
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/svgs/670764292aeefc910afc69c9_11-7.svg",
    title: "Automatic Cover Letter Generation",
    description: "Craft compelling cover letters with ease",
    linkText: "Learn more",
    linkHref: "#"
  },
  {
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/svgs/670764291b65c9ab3a7a240f_12-8.svg",
    title: "Tailored Outreach Emails",
    description: "Generate personalized emails for various situations",
    linkText: "Learn more",
    linkHref: "#"
  },
  {
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/svgs/670764299d45c69ea2c675b9_13-9.svg",
    title: "Comprehensive Interview Preparation",
    description: "Get custom questions, tips, and sample answers",
    linkText: "Learn more",
    linkHref: "#"
  },
  {
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/svgs/670764296b94f04ca50c2f67_14-5.svg",
    title: "Job-Specific Concept Explanations",
    description: "Understand key terms and requirements quickly",
    linkText: "Learn more",
    linkHref: "#"
  },
  {
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/svgs/67076429723ab354cdcd8dad_15-10.svg",
    title: "Smart Application Tracking",
    description: "Organize your job search effortlessly",
    linkText: "Learn more",
    linkHref: "#"
  },
  {
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/svgs/67076429e56d6e06e99a9043_16-11.svg",
    title: "Job Information Extraction",
    description: "View job details at a glance for easy decision-making",
    linkText: "Learn more",
    linkHref: "#"
  },
  {
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/svgs/6707642933bad5f9eb835c84_10-6.svg", // Reusing icon as fallback if specific one not found
    title: "Profile-Job Match Analysis",
    description: "Identify your strengths, weaknesses, and areas for improvement",
    linkText: "Learn more",
    linkHref: "#"
  },
  {
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/svgs/67076429e56d6e06e99a9043_16-11.svg", // Reusing icon for ATS optimized docs
    title: "ATS Optimized Documents",
    description: "Ensure your resume passes Applicant Tracking Systems",
    linkText: "Learn more",
    linkHref: "#"
  }
];

export default function FeaturesGrid() {
  return (
    <section className="py-[100px] bg-white">
      <div className="container mx-auto px-6 max-w-[1200px]">
        <div className="text-center mb-[60px]">
          <p className="text-[#0099ff] text-[14px] font-bold uppercase tracking-wider mb-2">Features</p>
          <h2 className="text-[42px] font-extrabold text-[#1a1a1a] leading-[1.2] max-w-[600px] mx-auto text-balance">
            Everything you need to land your dream job.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-[#f9f9f7] p-10 rounded-[12px] flex flex-col items-start min-h-[340px] transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="mb-8 h-[36px] w-[36px] relative flex items-center justify-center">
                <Image 
                  src={feature.icon} 
                  alt={feature.title} 
                  width={36} 
                  height={36} 
                  className="object-contain"
                />
              </div>
              <h3 className="text-[20px] font-bold text-[#1a1a1a] mb-4 leading-tight">
                {feature.title}
              </h3>
              <p className="text-[#666666] text-[16px] leading-[1.6] mb-8 flex-grow">
                {feature.description}
              </p>
              <a 
                href={feature.linkHref} 
                className="text-[#0099ff] text-[14px] font-semibold hover:underline"
              >
                {feature.linkText}
              </a>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-6">
          <a 
            href="https://app.firstresume.ai" 
            className="bg-[#1a1a1a] text-white px-[32px] py-[14px] rounded-full font-bold text-[16px] hover:bg-black transition-colors"
          >
            Get Started Today
          </a>
        </div>
      </div>
    </section>
  );
}