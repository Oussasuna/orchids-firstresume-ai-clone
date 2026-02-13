"use client";

import React, { useState } from "react";
import Image from "next/image";

const coverLetterFaqItems = [
  {
    question: "Is it cheating? Will my employer know?",
    answer: `No, using FirstResume is not cheating at all. It's a tool to help you present your true skills and experiences in the best possible light. Here's why:

1. We don't add false information: All content on your resume remains factual and based on the information you provide. We simply help you articulate your experiences more effectively.

2. It's about presentation, not fabrication: Our AI helps you highlight your relevant skills and achievements for each specific job application, much like a professional resume writer would do.

3. Tailored, not altered: We tailor your existing information to each job application, emphasizing the most relevant aspects of your background.

4. Industry-standard practice: Using tools or services to improve your resume is a common and accepted practice, similar to hiring a professional resume writer or career coach.

5. Employer perspective: Employers expect well-crafted, tailored resumes. They're interested in finding the best match for their position, and a well-presented resume helps them do that.

6. Cost-effective personalization: Unlike one-off professional editing services, we provide ongoing, job-specific tailoring at a fraction of the cost.

Remember, FirstResume is about empowering you to showcase your true potential effectively. It's a modern solution to the age-old challenge of presenting yourself confidently in a competitive job market.`,
  },
  {
    question: "Can I save different versions of my resume for future use?",
    answer:
      "Yes, FirstResumeAI allows you to save multiple versions of your tailored resumes. This feature enables you to quickly access and update previously created resumes for similar job applications in the future.",
  },
];

const features = [
  {
    title: "AI-Powered Resume Optimization",
    description: "Create tailored, ATS-friendly resumes in seconds",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-firstresume-ai/assets/svgs/6707642933bad5f9eb835c84_10-5.svg",
  },
  {
    title: "Automatic Cover Letter Generation",
    description: "Craft compelling cover letters with ease",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-firstresume-ai/assets/svgs/670764292aeefc910afc69c9_11-6.svg",
  },
  {
    title: "Tailored Outreach Emails",
    description: "Generate personalized emails for various situations",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-firstresume-ai/assets/svgs/670764291b65c9ab3a7a240f_12-7.svg",
  },
  {
    title: "Comprehensive Interview Preparation",
    description: "Get custom questions, tips, and sample answers",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-firstresume-ai/assets/svgs/670764299d45c69ea2c675b9_13-8.svg",
  },
  {
    title: "Job-Specific Concept Explanations",
    description: "Understand key terms and requirements quickly",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-firstresume-ai/assets/svgs/67076429723ab354cdcd8dad_15-9.svg",
  },
  {
    title: "Smart Application Tracking",
    description: "Organize your job search effortlessly",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-firstresume-ai/assets/svgs/67076429e56d6e06e99a9043_16-10.svg",
  },
  {
    title: "Job Information Extraction",
    description: "View job details at a glance for easy decision-making",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-firstresume-ai/assets/svgs/670764296b94f04ca50c2f67_14-2.svg",
  },
  {
    title: "Profile-Job Match Analysis",
    description:
      "Identify your strengths, weaknesses, and areas for improvement",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-firstresume-ai/assets/svgs/67076429ed07576cd6db828e_9-3.svg",
  },
  {
    title: "ATS Optimized Documents",
    description: "Ensure your resume passes Applicant Tracking Systems",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-firstresume-ai/assets/svgs/6707642926c2f09fcad827ca_8-4.svg",
  },
];

const StarIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M9 0L11.0206 6.9794L18 9L11.0206 11.0206L9 18L6.9794 11.0206L0 9L6.9794 6.9794L9 0Z"
      fill="#141414"
    />
  </svg>
);

export default function AiCoverLetterGeneratorPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="relative bg-white pt-[60px] pb-[40px] md:pt-[80px] md:pb-[60px]">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col items-center text-center">
          {/* Leading Heading */}
          <span className="text-[14px] font-bold text-[#0096ff] mb-4 tracking-normal">
            #1 AI Cover Letter Generator for GenZ
          </span>

          {/* Hero Title */}
          <h1 className="text-[32px] md:text-[48px] lg:text-[56px] font-bold text-[#1a1b1f] leading-[1.1] tracking-[-0.02em] max-w-[900px] mb-6">
            Create personalized cover letter to connect with hiring managers in
            seconds.
          </h1>

          {/* Hero Description */}
          <p className="text-[18px] text-[#666666] leading-[1.6] max-w-[720px] mb-8 font-normal">
            The smartest AI cover letter generator that understands both you and
            the job. FirstResume saves you 45 minutes per cover letter while
            maintaining your voice.
          </p>

          {/* CTA Button */}
          <div className="mb-12">
            <a
              href="https://app.firstresume.ai"
              className="inline-flex items-center justify-center bg-[#141414] text-white px-8 py-4 rounded-[12px] text-[16px] font-semibold transition-all duration-300 hover:opacity-90 active:scale-95 shadow-md"
            >
              Create your cover letter now
            </a>
          </div>

          {/* Demo Graphic */}
          <div className="w-full max-w-[1040px]">
            <div className="rounded-[12px] overflow-hidden border border-[#e5e7eb] shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-firstresume-ai/assets/images/692d73a6faed3c5121cd2ce5_Demo_20graphics_20_wide__-5.jpg"
                alt="FirstResume AI Cover Letter Generator Demo"
                width={1200}
                height={600}
                className="w-full h-auto object-cover"
                priority
              />
            </div>
          </div>
        </div>

        {/* Trusted logos */}
        <div className="mt-16 max-w-[1200px] mx-auto px-6">
          <p className="text-[14px] font-bold text-[#666666] uppercase tracking-[0.1em] mb-8 text-center opacity-60">
            Trusted around the world
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-6 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <img
              src="https://cdn.prod.website-files.com/67065b18171e78a558433e90/6712068c6a308945356266ed_14.avif"
              alt="Partner"
              className="h-[32px] w-auto"
            />
            <img
              src="https://cdn.prod.website-files.com/67065b18171e78a558433e90/6712068cd5ad4023c3c216e0_8.avif"
              alt="Partner"
              className="h-[32px] w-auto"
            />
            <img
              src="https://cdn.prod.website-files.com/67065b18171e78a558433e90/6712068cec734bf960d01b47_1.avif"
              alt="Partner"
              className="h-[32px] w-auto"
            />
            <img
              src="https://cdn.prod.website-files.com/67065b18171e78a558433e90/68de3ca7461dc1e8e2e329b2_HKUBS_Standard_Coloured_Shield_Blue_Text_Logo.webp"
              alt="HKUBS"
              className="h-[40px] w-auto"
            />
            <img
              src="https://cdn.prod.website-files.com/67065b18171e78a558433e90/68de3ca77db09da719256750_CUHK%20MBA%20logo.png"
              alt="CUHK MBA"
              className="h-[40px] w-auto"
            />
            <img
              src="https://cdn.prod.website-files.com/67065b18171e78a558433e90/67eba18e4a1c0318c7382bc4_CityU_logo.svg.avif"
              alt="CityU"
              className="h-[36px] w-auto"
            />
            <img
              src="https://cdn.prod.website-files.com/67065b18171e78a558433e90/67eba18ea4e9cb4e445dec2e_polyu-logo.avif"
              alt="PolyU"
              className="h-[36px] w-auto"
            />
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="bg-white py-[100px]">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col items-center">
          <span className="text-[14px] font-bold text-[#0096ff] mb-4 uppercase tracking-[0.02em]">
            How it works?
          </span>

          <h2 className="text-[36px] md:text-[42px] font-semibold text-[#1a1b1f] leading-[1.2] text-center max-w-[800px] mb-[60px]">
            First prepare a resume ... Click, and BAM! There is your cover
            letter.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-[32px] w-full mb-[48px]">
            {[
              {
                icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-firstresume-ai/assets/svgs/670764296b94f04ca50c2f67_14-2.svg",
                title: "Step 1:\nFind a job post",
                desc: "Start searching for jobs anywhere you want and paste the job description in the box in FirstResume.",
              },
              {
                icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-firstresume-ai/assets/svgs/67076429ed07576cd6db828e_9-3.svg",
                title: "Step 2:\nPrepare the resume",
                desc: "Use FirstResume to prepare a tailored resume for the job in one click.",
              },
              {
                icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-firstresume-ai/assets/svgs/6707642926c2f09fcad827ca_8-4.svg",
                title: "Step 3:\nClick ... there you go",
                desc: "One click, and your cover letter that goes with your resume is ready. Feel free to manually edit it if needed.",
              },
            ].map((step, i) => (
              <div
                key={i}
                className="flex flex-col items-center text-center p-4"
              >
                <div className="mb-6 min-h-[48px] flex items-center justify-center">
                  <Image
                    src={step.icon}
                    alt={step.title}
                    width={34}
                    height={34}
                    className="object-contain"
                  />
                </div>
                <h3 className="text-[20px] font-bold text-[#141414] mb-4 leading-[1.3] whitespace-pre-line">
                  {step.title}
                </h3>
                <p className="text-[16px] text-[#666666] leading-[1.6]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <a
            href="https://app.firstresume.ai"
            className="bg-[#141414] text-white px-[32px] py-[16px] text-[16px] font-semibold rounded-full transition-all duration-300 hover:opacity-90 active:scale-95"
          >
            That&apos;s it! Give it a go!
          </a>
        </div>
      </section>

      {/* ===== AI ALIGNMENT (dark section) ===== */}
      <section className="bg-[#141414] py-[100px] px-6 text-white text-center">
        <div className="max-w-[1200px] mx-auto">
          <p className="text-[14px] font-bold text-[#0096ff] mb-4 tracking-normal">
            What is special about us?
          </p>

          <h2 className="text-[36px] md:text-[42px] font-semibold leading-[1.2] mb-6 max-w-[800px] mx-auto text-white">
            Our AI ensures alignment between your resume and cover letter.
          </h2>

          <p className="text-[18px] font-normal leading-[1.6] text-white/80 max-w-[850px] mx-auto mb-12">
            While other tools generate standalone letters that might contradict
            your resume, FirstResume analyzes your actual resume content to
            create a perfectly matched narrative, maintaining consistency across
            all your application materials.
          </p>

          <div className="relative mx-auto mt-8 flex justify-center">
            <div className="w-full max-w-[600px] rounded-lg overflow-hidden border border-white/10 shadow-2xl">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-firstresume-ai/assets/images/692d73ee253c128f59ec1fb0_cover_20letter_20generato-13.png"
                alt="FirstResume Cover Letter Generator Screenshot"
                width={600}
                height={315}
                className="w-full h-auto block object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURE BLOCK 1: Save Hours (text LEFT, image RIGHT) ===== */}
      <section className="py-[100px] bg-white overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-[80px]">
            <div className="flex-1">
              <h2 className="text-[36px] lg:text-[42px] font-semibold text-[#1A1B1F] leading-[1.2] tracking-[-0.01em] mb-6">
                Save Hours On Every Application.
              </h2>
              <p className="text-[#666666] text-[18px] leading-[1.6] mb-8 max-w-[540px]">
                Transform cover letter writing from 45 minutes to 2 minutes,
                letting you focus on what matters most in your job search.
              </p>

              <ul className="space-y-4 mb-10">
                {[
                  "One-click generation saves you hours of writing and editing",
                  "No more staring at blank pages wondering what to write",
                  "Focus on job searching while AI handles the writing",
                ].map((text, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="mt-1 flex-shrink-0">
                      <StarIcon />
                    </div>
                    <span className="text-[#1A1B1F] text-[16px] font-medium">
                      {text}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="https://app.firstresume.ai"
                className="inline-flex items-center justify-center bg-[#141414] text-white px-8 py-4 rounded-[12px] text-[16px] font-semibold transition-all duration-300 hover:opacity-90 active:scale-95"
              >
                Create your cover letter
              </a>
            </div>

            <div className="flex-1">
              <div className="relative w-full aspect-square max-w-[500px] mx-auto lg:ml-auto">
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-firstresume-ai/assets/images/692e546ee175581f7f5f5b0d_Demo_20graphics_20_Square-14.jpg"
                  alt="AI Cover Letter Generator Demo"
                  fill
                  className="object-contain rounded-[12px] border border-[#E5E7EB]"
                  sizes="(max-width: 768px) 100vw, 500px"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURE BLOCK 2: Strengthen (image LEFT, text RIGHT) ===== */}
      <section className="bg-white py-[100px] overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-[80px]">
            <div className="w-full md:w-1/2 flex justify-center md:justify-start">
              <div className="relative w-full max-w-[500px] aspect-square rounded-[12px] overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-firstresume-ai/assets/images/692e562f1dada2f69eea882e_Demo_20graphics_20_Square-15.jpg"
                  alt="Strengthen Your Job Applications"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 500px"
                />
              </div>
            </div>

            <div className="w-full md:w-1/2 flex flex-col items-start text-left">
              <h2 className="text-[36px] md:text-[42px] font-semibold leading-[1.2] tracking-[-0.01em] text-[#1A1B1F] mb-6">
                Strengthen Your Job Applications.
              </h2>
              <p className="text-[18px] font-normal leading-[1.6] text-[#666666] mb-8">
                Stand out from other candidates with cover letters that showcase
                your experience and story in the most impactful way possible.
              </p>

              <ul className="space-y-4 mb-10 w-full">
                {[
                  "Highlight achievements that best match the job requirements",
                  "Create natural connections with the company's values and needs",
                  "Include relevant keywords that align with the job description",
                ].map((text, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="mt-1 flex-shrink-0">
                      <StarIcon />
                    </div>
                    <span className="text-[16px] leading-[1.5] text-[#1A1B1F] font-medium">
                      {text}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="https://app.firstresume.ai"
                className="inline-flex items-center justify-center bg-[#141414] text-white rounded-full px-[32px] py-[14px] text-[16px] font-semibold transition-all duration-300 hover:opacity-90 active:scale-95"
              >
                Beat your competition
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURE BLOCK 3: Consistency (text LEFT, image RIGHT) ===== */}
      <section className="bg-white py-[100px] overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-20">
            <div className="w-full md:w-1/2 flex flex-col items-start text-left">
              <h2 className="text-[32px] md:text-[42px] font-semibold leading-[1.2] tracking-[-0.01em] text-[#1A1B1F] mb-6">
                Perfect Resume and Letter Consistency.
              </h2>
              <p className="text-[18px] leading-[1.6] text-[#666666] font-normal mb-8 max-w-[500px]">
                Every cover letter perfectly complements your resume, ensuring
                your application tells one consistent, powerful story.
              </p>

              <ul className="space-y-4 mb-8 w-full">
                {[
                  "AI analyzes your resume to maintain consistent narratives",
                  "No contradictions between experience descriptions",
                  "Creates natural extensions of your resume stories",
                ].map((text, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="mt-1 flex-shrink-0">
                      <StarIcon />
                    </div>
                    <span className="text-[16px] leading-[1.5] text-[#1A1B1F] font-medium">
                      {text}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="https://app.firstresume.ai"
                className="inline-flex items-center justify-center bg-[#141414] text-white px-8 py-4 rounded-full text-base font-semibold transition-all duration-300 hover:opacity-90 active:scale-95"
              >
                Start now
              </a>
            </div>

            <div className="w-full md:w-1/2 flex justify-center md:justify-end">
              <div className="relative w-full max-w-[540px] aspect-square rounded-[12px] overflow-hidden border border-[#E5E7EB]">
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-firstresume-ai/assets/images/692e53b67c45378ce43c713f_Demo_20graphics_20_Square-16.jpg"
                  alt="Resume and Letter Consistency"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 540px"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURE BLOCK 4: No Generic Templates (image LEFT, text RIGHT) ===== */}
      <section className="bg-white py-[100px] overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
            <div className="w-full lg:w-1/2 flex justify-center lg:justify-start">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-firstresume-ai/assets/images/692e581f848d9b7de0aab630_Demo_20graphics_20_Square-17.jpg"
                alt="AI Cover Letter Customization"
                width={560}
                height={560}
                className="rounded-[12px] border border-gray-100 object-contain w-full h-auto max-w-[560px]"
              />
            </div>

            <div className="w-full lg:w-1/2 flex flex-col items-start text-left">
              <h2 className="text-[32px] md:text-[42px] font-semibold leading-[1.2] tracking-[-0.01em] text-[#1a1b1f] mb-6">
                No More Stiff, Generic Cover Letter Templates.
              </h2>
              <p className="text-[18px] font-normal leading-[1.6] text-[#666666] mb-8">
                Say goodbye to stiff, cookie-cutter cover letters. Create
                natural, conversational writing that actually sounds human.
              </p>

              <ul className="space-y-4 mb-10 w-full">
                {[
                  "Fresh, personalized content instead of overused templates",
                  "Natural language that engages hiring managers",
                  "Professional yet conversational tone that stands out",
                ].map((text, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="mt-1 flex-shrink-0">
                      <StarIcon />
                    </div>
                    <span className="text-[16px] leading-[1.5] text-[#1a1b1f] font-normal">
                      {text}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="https://app.firstresume.ai"
                className="inline-flex items-center justify-center bg-[#141414] text-white px-8 py-4 rounded-full text-[16px] font-semibold transition-all duration-300 hover:opacity-90 active:scale-95"
              >
                Personalize today
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="bg-white py-[100px]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-[14px] font-bold text-[#0096ff] mb-4 uppercase tracking-normal">
              What our users say
            </p>
            <h2 className="text-[36px] md:text-[42px] font-semibold text-[#1a1b1f] mb-8 tracking-tight">
              Loved by the community.
            </h2>
            <div className="flex justify-center mb-12">
              <img
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-firstresume-ai/assets/images/6731ded82cf0cde8f25b019e_FirstResume%20glossary%20Graphics%20wide.avif"
                alt="Community illustration"
                className="w-[422px] max-w-full h-auto"
              />
            </div>
          </div>

          {/* Testimonial cards */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-16">
            <div className="md:col-span-6 bg-[#f8f8f7] rounded-[12px] p-8 flex flex-col justify-between shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
              <div>
                <p className="text-[24px] font-medium leading-[1.4] text-[#1a1b1f] mb-6">
                  &quot;We partner with FirstResume because they are the most
                  seamless CV polishing tool in the market empowered by
                  AI&quot;
                </p>
                <a
                  href="#"
                  className="text-[14px] font-semibold text-[#0096ff] hover:underline mb-8 inline-block"
                >
                  Read more
                </a>
              </div>
              <div className="flex items-center gap-4 mt-8">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#e5e7eb] bg-white">
                  <img
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-firstresume-ai/assets/images/6718cca0376447dc5a6284a9_FirstResume_pricing_graph-19.avif"
                    alt="CUHK MBA Programme"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-[18px] font-bold text-[#141414]">
                  CUHK MBA Programme
                </h3>
              </div>
            </div>

            <div className="md:col-span-6 grid grid-rows-2 gap-6">
              <div className="bg-[#f8f8f7] rounded-[12px] p-8 flex flex-col justify-between shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
                <p className="text-[16px] leading-[1.6] text-[#666666] mb-6 italic">
                  &quot;Tried chatgpt for weeks and got zero interviews...
                  FirstResume got me 3 callbacks in the first month?? actually
                  sounds like me and takes 2 mins. worth every $$&quot;
                </p>
                <div className="flex items-center gap-4">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#e5e7eb] bg-white">
                    <img
                      src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-firstresume-ai/assets/images/6718cca073a7e06ce18ffd50_FirstResume_pricing_graph-20.avif"
                      alt="Sarah"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="text-[14px] font-bold text-[#1a1b1f]">
                      Sarah
                    </div>
                    <div className="text-[12px] text-[#666666]">
                      Product Manager @ Google
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#f8f8f7] rounded-[12px] p-8 flex flex-col justify-between shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
                <p className="text-[16px] leading-[1.6] text-[#666666] mb-6 italic">
                  &quot;Been using FirstResume for the past month and wow...
                  applied to 40 jobs already and got 4 interviews! Usually
                  I&apos;d spend forever tweaking each resume but this does it
                  so much better than I could.&quot;
                </p>
                <div className="flex items-center gap-4">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#e5e7eb] bg-white">
                    <img
                      src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-firstresume-ai/assets/images/6718cca11021c08545ed4b0a_FirstResume_pricing_graph-21.avif"
                      alt="Michael"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="text-[14px] font-bold text-[#1a1b1f]">
                      Michael
                    </div>
                    <div className="text-[12px] text-[#666666]">
                      Business Analyst @ PwC
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {[
              { num: "562,192", label: "Users" },
              { num: "4.9/5", label: "Rating" },
              { num: "39", label: "Countries" },
              { num: "625,000+", label: "Job applications" },
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-[#f8f8f7] p-8 rounded-[12px] text-center border border-[#e5e7eb]/50"
              >
                <div className="text-[32px] font-bold text-[#141414] mb-1">
                  {stat.num}
                </div>
                <div className="text-[14px] font-bold text-[#666666] uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center">
            <a
              href="https://app.firstresume.ai"
              className="inline-flex items-center justify-center bg-[#141414] text-white px-8 py-4 rounded-full text-[16px] font-semibold hover:opacity-90 transition-all duration-300 active:scale-95"
            >
              See for yourself
            </a>
          </div>
        </div>
      </section>

      {/* ===== MORE THAN A COVER LETTER + JOB HUNT AGENT ===== */}
      <section className="py-[100px] bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="mb-12">
            <span className="text-[14px] font-bold text-[#0096ff] mb-4 block leading-[1.4]">
              Simply brilliant.
            </span>
            <h2 className="text-[36px] md:text-[42px] font-semibold text-[#1a1b1f] mb-6 leading-[1.2] max-w-[800px]">
              More than a cover letter generator. <br />
              An AI Job Hunt Agent.
            </h2>
            <p className="text-[18px] text-[#666666] leading-[1.6] max-w-[800px]">
              FirstResume is the most intelligent AI in the market that automates
              every step of your application while giving you personalised
              insights to maximise your chances with minimal effort.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {/* Main card */}
            <div className="bg-white border border-[#e5e7eb] rounded-[12px] p-8 shadow-[0_4px_20px_rgba(0,0,0,0.04)] flex flex-col justify-between min-h-[500px]">
              <div>
                <h3 className="text-[24px] font-semibold text-[#1a1b1f] mb-4">
                  End-to-End Solution.
                </h3>
                <p className="text-[16px] text-[#666666] leading-[1.5] mb-6">
                  Prepares everything you possibly need with your job application
                  in a one-click streamline experience.
                </p>
                <div className="flex flex-wrap gap-2 mb-10">
                  <span className="px-3 py-1 bg-[#e0f2fe] text-[#0369a1] text-[12px] font-bold rounded-full">
                    AI Resume Builder
                  </span>
                  <span className="px-3 py-1 bg-[#dcfce7] text-[#15803d] text-[12px] font-bold rounded-full">
                    Cover Letter Generator
                  </span>
                  <span className="px-3 py-1 bg-[#fef9c3] text-[#a16207] text-[12px] font-bold rounded-full">
                    Interview Preparation
                  </span>
                  <span className="px-3 py-1 bg-[#fee2e2] text-[#b91c1c] text-[12px] font-bold rounded-full">
                    Compatibility Analysis
                  </span>
                  <span className="px-3 py-1 bg-[#f3e8ff] text-[#7e22ce] text-[12px] font-bold rounded-full">
                    AI Job Application Tracker
                  </span>
                  <span className="px-3 py-1 bg-[#f8f8f7] text-[#666666] text-[12px] font-bold rounded-full">
                    and more ...
                  </span>
                </div>
              </div>
              <div className="mt-auto relative w-full h-[200px]">
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-firstresume-ai/assets/images/6797515914ca99581c4b3516_FR_20end_20to_20end-22.avif"
                  alt="End to End Solution"
                  fill
                  className="object-contain object-left-bottom"
                />
              </div>
            </div>

            {/* Right column */}
            <div className="flex flex-col gap-6 h-full">
              <div className="bg-white border border-[#e5e7eb] rounded-[12px] p-8 shadow-[0_4px_20px_rgba(0,0,0,0.04)] flex-1">
                <h3 className="text-[20px] font-semibold text-[#1a1b1f] mb-3">
                  As Thoughtful As A Human.
                </h3>
                <p className="text-[16px] text-[#666666] leading-[1.5]">
                  FirstResume gives you human-level analysis and feedback, and
                  guide that catches what you missed for perfect applications.
                </p>
              </div>
              <div className="bg-white border border-[#e5e7eb] rounded-[12px] p-8 shadow-[0_4px_20px_rgba(0,0,0,0.04)] flex-1">
                <h3 className="text-[20px] font-semibold text-[#1a1b1f] mb-3">
                  Perfectly Tailored, Every Time.
                </h3>
                <p className="text-[16px] text-[#666666] leading-[1.5]">
                  Analyzes each job and highlights your most relevant experiences
                  that perfectly match what employers want.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURES GRID ===== */}
      <section className="bg-white py-[100px]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[#0096ff] text-[14px] font-bold uppercase tracking-wide mb-4 block">
              Features
            </span>
            <h2 className="text-[#1A1B1F] text-[36px] md:text-[42px] font-semibold leading-[1.2] mb-6 tracking-[-0.01em]">
              Everything you need <br /> to land your dream job.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-[#f8f8f7] rounded-[12px] p-8 flex flex-col h-full transition-all duration-300 hover:shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:-translate-y-1"
              >
                <div className="mb-6">
                  <Image
                    src={feature.icon}
                    alt={feature.title}
                    width={32}
                    height={32}
                    className="object-contain"
                  />
                </div>
                <h3 className="text-[#1A1B1F] text-[20px] font-bold mb-3 leading-[1.4]">
                  {feature.title}
                </h3>
                <p className="text-[#666666] text-[16px] leading-[1.6] mb-6 flex-grow">
                  {feature.description}
                </p>
                <a
                  href="#"
                  className="text-[#0096ff] text-[14px] font-semibold hover:underline mt-auto inline-flex items-center"
                >
                  Learn more
                </a>
              </div>
            ))}
          </div>

          <div className="flex justify-center">
            <a
              href="https://app.firstresume.ai"
              className="bg-[#141414] text-white px-8 py-4 text-[16px] font-semibold leading-[1] hover:opacity-90 transition-all rounded-full"
            >
              Get Started Today
            </a>
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="bg-white py-[100px]">
        <div className="max-w-[1200px] mx-auto px-6">
          <h2 className="text-[36px] md:text-[42px] font-semibold text-[#1a1b1f] mb-12 text-center">
            Frequently Asked Questions
          </h2>

          <div className="flex flex-col gap-6">
            {coverLetterFaqItems.map((item, index) => (
              <div
                key={index}
                className="bg-[#f8f8f7] rounded-[12px] p-8 md:p-12 shadow-[0_4px_20px_rgba(0,0,0,0.04)]"
              >
                <h3 className="text-[24px] font-semibold leading-[1.4] text-[#1a1b1f] mb-6">
                  {item.question}
                </h3>
                <div className="text-[18px] leading-[1.6] text-[#666666] whitespace-pre-line">
                  {item.answer}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="bg-white py-[100px] flex flex-col items-center overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <h2 className="text-[36px] md:text-[42px] font-semibold leading-[1.2] tracking-[-0.01em] text-[#1a1b1f] mb-8">
            Your success begins here.
          </h2>

          <div className="mb-14">
            <a
              href="https://app.firstresume.ai"
              className="inline-flex items-center justify-center rounded-full bg-[#141414] px-8 py-3.5 text-base font-semibold text-white transition-all duration-300 hover:opacity-90 active:scale-95"
            >
              Get Started Now
            </a>
          </div>

          <div
            className="relative w-full max-w-[1040px] mx-auto rounded-[24px] overflow-hidden"
            style={{
              backgroundColor: "#abcdeb61",
              padding: "40px 40px 0px 40px",
            }}
          >
            <div className="relative w-full aspect-[1040/560] shadow-2xl rounded-t-[12px] overflow-hidden border border-white/20">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-firstresume-ai/assets/images/6909cee02cee4c3dfd8d0d18_Untitled_20presentation_2-25.png"
                alt="FirstResume Dashboard Preview"
                fill
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
