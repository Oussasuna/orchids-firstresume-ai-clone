"use client";

import React, { useState } from "react";

const coverLetterFaqItems = [
  {
    question: "What makes FirstResume's cover letter generator different from others?",
    answer: "FirstResume's cover letter generator uses advanced AI that cross-references your resume content with the specific job description to create truly personalized cover letters. Unlike generic templates, every letter is unique and tailored to highlight your most relevant qualifications for each position.",
  },
  {
    question: "How does the AI personalize my cover letter?",
    answer: "Our AI analyzes your resume skills, experiences, and achievements, then matches them against the job requirements. It identifies the most relevant talking points, adapts the tone and language to match the industry, and crafts a compelling narrative that connects your background to the role.",
  },
  {
    question: "Can I edit the generated cover letter?",
    answer: "Absolutely! You have full control to review and edit all generated content. Our AI provides a strong, professionally written starting point, but you can customize every detail to ensure it perfectly represents your voice and experience.",
  },
  {
    question: "Does it work for different industries?",
    answer: "Yes, our AI is trained across all major industries and adapts its tone, terminology, and structure accordingly. Whether you're applying in tech, finance, healthcare, marketing, or any other field, the cover letter will be appropriately tailored.",
  },
  {
    question: "Is my data secure?",
    answer: "Yes, we use bank-level encryption to protect your personal information and do not share it with third parties. Your data is stored securely and you can delete your account and all associated data at any time.",
  },
  {
    question: "How long does it take to generate a cover letter?",
    answer: "Just seconds! Once you have your resume uploaded and select a job, our AI generates a complete, personalized cover letter in under 30 seconds. You can then review and make any edits you'd like.",
  },
  {
    question: "Do I need a resume first?",
    answer: "Yes, FirstResume generates your cover letter based on your resume content to ensure consistency between your documents. If you don't have a resume yet, you can use our AI Resume Builder to create one first — then generate a matching cover letter with one click.",
  },
];

const features = [
  {
    title: "AI-Powered Resume Optimization",
    description: "Create tailored, ATS-friendly resumes in seconds",
    icon: "https://cdn.prod.website-files.com/67065b18171e78a558433e90/6707642926c2f09fcad827ca_8.svg",
  },
  {
    title: "Automatic Cover Letter Generation",
    description: "Craft compelling cover letters with ease",
    icon: "https://cdn.prod.website-files.com/67065b18171e78a558433e90/67076429ed07576cd6db828e_9.svg",
  },
  {
    title: "Tailored Outreach Emails",
    description: "Generate personalized emails for various situations",
    icon: "https://cdn.prod.website-files.com/67065b18171e78a558433e90/6707642933bad5f9eb835c84_10.svg",
  },
  {
    title: "Comprehensive Interview Preparation",
    description: "Get custom questions, tips, and sample answers",
    icon: "https://cdn.prod.website-files.com/67065b18171e78a558433e90/670764292aeefc910afc69c9_11.svg",
  },
  {
    title: "Job-Specific Concept Explanations",
    description: "Understand key terms and requirements quickly",
    icon: "https://cdn.prod.website-files.com/67065b18171e78a558433e90/670764291b65c9ab3a7a240f_12.svg",
  },
  {
    title: "Smart Application Tracking",
    description: "Organize your job search effortlessly",
    icon: "https://cdn.prod.website-files.com/67065b18171e78a558433e90/670764299d45c69ea2c675b9_13.svg",
  },
  {
    title: "Job Information Extraction",
    description: "View job details at a glance for easy decision-making",
    icon: "https://cdn.prod.website-files.com/67065b18171e78a558433e90/670764296b94f04ca50c2f67_14.svg",
  },
  {
    title: "Profile-Job Match Analysis",
    description: "Identify your strengths, weaknesses, and areas for improvement",
    icon: "https://cdn.prod.website-files.com/67065b18171e78a558433e90/67076429723ab354cdcd8dad_15.svg",
  },
  {
    title: "ATS Optimized Documents",
    description: "Ensure your resume passes Applicant Tracking Systems",
    icon: "https://cdn.prod.website-files.com/67065b18171e78a558433e90/67076429e56d6e06e99a9043_16.svg",
  },
];

export default function AiCoverLetterGeneratorPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="relative bg-gradient-to-br from-[#1a0533] via-[#2d1b69] to-[#1a0533] py-[80px] md:py-[120px] overflow-hidden">
        {/* Subtle gradient orbs */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#6c3baa] rounded-full opacity-20 blur-[150px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#4f46e5] rounded-full opacity-15 blur-[120px] pointer-events-none" />

        <div className="container mx-auto max-w-[1200px] px-6 relative z-10">
          <div className="flex flex-col items-center text-center">
            {/* Badge */}
            <span className="inline-block bg-[#0099ff]/15 text-[#5ebbff] text-[13px] font-semibold px-5 py-2 rounded-full mb-8 border border-[#0099ff]/20">
              #1 Cover Letter Generator for GenZ
            </span>

            {/* H1 */}
            <h1 className="text-[36px] md:text-[52px] lg:text-[60px] font-extrabold text-white leading-[1.1] tracking-[-0.02em] mb-6 max-w-[900px]">
              Create personalized cover letter to connect with hiring managers in seconds.
            </h1>

            {/* Subtitle */}
            <p className="text-[16px] md:text-[18px] text-white/70 leading-[1.6] mb-10 max-w-[680px]">
              FirstResume generates cover letters that match your skills and tone. No more generic templates — get a letter that stands out, every time.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-16">
              <a
                href="https://app.firstresume.ai"
                className="bg-black text-white px-8 py-4 rounded-full text-[16px] font-bold hover:scale-105 transition-transform duration-200"
              >
                Get Started Free
              </a>
              <a
                href="#how-it-works"
                className="border-2 border-white/40 text-white px-8 py-4 rounded-full text-[16px] font-bold hover:bg-white/10 transition-all duration-200"
              >
                See how it works
              </a>
            </div>

            {/* Hero Screenshot */}
            <div className="w-full max-w-[800px] rounded-[16px] overflow-hidden shadow-2xl border border-white/10">
              <img
                src="https://cdn.prod.website-files.com/67065b18171e78a558433e90/6744de2b0694687834a89764_screely-1732566504498.png"
                alt="FirstResume Cover Letter Generator"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section id="how-it-works" className="bg-white py-[80px] md:py-[120px]">
        <div className="container mx-auto max-w-[1200px] px-6">
          <div className="text-center mb-16">
            <h2 className="text-[32px] md:text-[42px] font-extrabold text-[#1a1a1a] leading-[1.2] tracking-[-0.02em]">
              First prepare a resume ... Click, and BAM!{" "}
              <br className="hidden md:block" />
              There is your cover letter.
            </h2>
          </div>

          {/* 3 Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-[64px] h-[64px] bg-[#f8f7f5] rounded-[16px] flex items-center justify-center mb-6">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <polyline points="10 9 9 9 8 9" />
                </svg>
              </div>
              <h3 className="text-[20px] font-bold text-[#1a1a1a] mb-3">Create a resume</h3>
              <p className="text-[#666666] text-[15px] leading-[1.6]">
                Upload your existing resume or build one from scratch using our AI Resume Builder.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-[64px] h-[64px] bg-[#f8f7f5] rounded-[16px] flex items-center justify-center mb-6">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5" />
                </svg>
              </div>
              <h3 className="text-[20px] font-bold text-[#1a1a1a] mb-3">Click generate</h3>
              <p className="text-[#666666] text-[15px] leading-[1.6]">
                Select the job you&apos;re applying to and click generate. Our AI does the rest.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-[64px] h-[64px] bg-[#f8f7f5] rounded-[16px] flex items-center justify-center mb-6">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <h3 className="text-[20px] font-bold text-[#1a1a1a] mb-3">Get your cover letter</h3>
              <p className="text-[#666666] text-[15px] leading-[1.6]">
                Review your personalized cover letter, make edits if needed, and download.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="flex justify-center">
            <a
              href="https://app.firstresume.ai"
              className="bg-[#1a1a1a] text-white px-8 py-4 rounded-full text-[16px] font-bold hover:scale-105 transition-transform duration-200"
            >
              Create Your Cover Letter
            </a>
          </div>
        </div>
      </section>

      {/* ===== AI ALIGNMENT SECTION (dark bg) ===== */}
      <section className="bg-[#111111] py-[80px] md:py-[120px]">
        <div className="container mx-auto max-w-[1200px] px-6">
          <div className="text-center mb-12">
            <p className="text-[#0099ff] text-[13px] font-semibold tracking-wide uppercase mb-4">
              Smart AI Technology
            </p>
            <h2 className="text-[32px] md:text-[42px] font-extrabold text-white leading-[1.2] tracking-[-0.02em] mb-6 max-w-[800px] mx-auto">
              Our AI ensures alignment between your resume and cover letter.
            </h2>
            <p className="text-white/60 text-[16px] md:text-[18px] leading-[1.6] max-w-[700px] mx-auto">
              Every detail matters. FirstResume AI cross-references your resume skills, experiences, and job requirements to produce a cover letter that perfectly complements your application — no contradictions, no gaps.
            </p>
          </div>

          {/* Screenshot */}
          <div className="max-w-[900px] mx-auto rounded-[16px] overflow-hidden shadow-2xl border border-white/10">
            <img
              src="https://cdn.prod.website-files.com/67065b18171e78a558433e90/6744de2b0694687834a89764_screely-1732566504498.png"
              alt="Cover letter editor with resume alignment"
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* ===== FEATURE BLOCK 1: text LEFT, illustration RIGHT ===== */}
      <section className="bg-white py-[80px] md:py-[100px]">
        <div className="container mx-auto max-w-[1200px] px-6">
          {/* Bullet points row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <ul className="space-y-5 mb-8">
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-[#f0f0f0] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M2 6L5 9L10 3" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span className="text-[16px] text-[#444]">AI analyzes your resume content</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-[#f0f0f0] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M2 6L5 9L10 3" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span className="text-[16px] text-[#444]">Matches tone and language to the job</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-[#f0f0f0] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M2 6L5 9L10 3" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span className="text-[16px] text-[#444]">Highlights your most relevant achievements</span>
                </li>
              </ul>
            </div>
            <div className="flex justify-center">
              <img
                src="https://cdn.prod.website-files.com/67065b18171e78a558433e90/67d92b140562f386df7fd462_FR%20Graphics%20(2).avif"
                alt="AI analysis illustration"
                className="w-[280px] h-auto"
              />
            </div>
          </div>

          {/* Strengthen Your Job Applications */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-[28px] md:text-[36px] font-extrabold text-[#1a1a1a] leading-[1.2] mb-4">
                Strengthen Your Job Applications.
              </h3>
              <p className="text-[#666666] text-[16px] md:text-[18px] leading-[1.6] mb-8">
                A strong cover letter can be the deciding factor. Our AI crafts letters that complement your resume perfectly, highlighting your most relevant qualifications and demonstrating genuine interest in each role.
              </p>
              <a
                href="https://app.firstresume.ai"
                className="bg-[#1a1a1a] text-white px-8 py-4 rounded-full text-[16px] font-bold hover:scale-105 transition-transform duration-200 inline-block"
              >
                Create Your Cover Letter
              </a>
            </div>
            <div className="flex justify-center">
              <div className="bg-[#f8f7f5] rounded-[16px] p-8 w-full max-w-[460px]">
                <img
                  src="https://cdn.prod.website-files.com/67065b18171e78a558433e90/6744de2b0694687834a89764_screely-1732566504498.png"
                  alt="Cover letter strengthening your application"
                  className="w-full h-auto rounded-[8px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURE BLOCK 2: illustration LEFT, text RIGHT ===== */}
      <section className="bg-[#f8f7f5] py-[80px] md:py-[100px]">
        <div className="container mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center order-2 md:order-1">
              <div className="bg-white rounded-[16px] p-8 w-full max-w-[460px] shadow-sm">
                <img
                  src="https://cdn.prod.website-files.com/67065b18171e78a558433e90/6744de2b0694687834a89764_screely-1732566504498.png"
                  alt="Resume and cover letter consistency"
                  className="w-full h-auto rounded-[8px]"
                />
              </div>
            </div>
            <div className="order-1 md:order-2">
              <h3 className="text-[28px] md:text-[36px] font-extrabold text-[#1a1a1a] leading-[1.2] mb-6">
                Perfect Resume and Letter Consistency.
              </h3>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center flex-shrink-0 mt-0.5 border border-[#e5e5e5]">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M2 6L5 9L10 3" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span className="text-[16px] text-[#444]">Consistent messaging across documents</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center flex-shrink-0 mt-0.5 border border-[#e5e5e5]">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M2 6L5 9L10 3" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span className="text-[16px] text-[#444]">No contradicting information</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center flex-shrink-0 mt-0.5 border border-[#e5e5e5]">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M2 6L5 9L10 3" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span className="text-[16px] text-[#444]">Unified professional narrative</span>
                </li>
              </ul>
              <a
                href="https://app.firstresume.ai"
                className="bg-[#1a1a1a] text-white px-8 py-4 rounded-full text-[16px] font-bold hover:scale-105 transition-transform duration-200 inline-block"
              >
                Get Started
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURE BLOCK 3: text LEFT, illustration RIGHT ===== */}
      <section className="bg-white py-[80px] md:py-[100px]">
        <div className="container mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-[28px] md:text-[36px] font-extrabold text-[#1a1a1a] leading-[1.2] mb-6">
                No More Stiff, Generic Cover Letter Templates.
              </h3>
              <p className="text-[#666666] text-[16px] md:text-[18px] leading-[1.6] mb-8">
                Forget cookie-cutter templates that sound robotic. FirstResume generates cover letters that sound like you — natural, confident, and personalized. Every letter reads like it was thoughtfully written by a human, not churned out by a machine.
              </p>
              <a
                href="https://app.firstresume.ai"
                className="bg-[#1a1a1a] text-white px-8 py-4 rounded-full text-[16px] font-bold hover:scale-105 transition-transform duration-200 inline-block"
              >
                Create Your Cover Letter
              </a>
            </div>
            <div className="flex justify-center">
              <img
                src="https://cdn.prod.website-files.com/67065b18171e78a558433e90/6731ded82cf0cde8f25b019e_FirstResume%20glossary%20Graphics%20wide.avif"
                alt="Natural, human-sounding cover letters"
                className="w-[360px] h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="bg-white py-[80px] lg:py-[100px]">
        <div className="container mx-auto px-6 max-w-[1248px]">
          <div className="text-center mb-12">
            <p className="text-[#0099ff] text-[14px] font-semibold tracking-wide uppercase mb-3">
              What our users say
            </p>
            <h2 className="text-[36px] lg:text-[42px] font-extrabold text-[#1a1a1a] mb-10">
              Loved by the community.
            </h2>
            <div className="flex justify-center mb-12">
              <img
                src="https://cdn.prod.website-files.com/67065b18171e78a558433e90/6731ded82cf0cde8f25b019e_FirstResume%20glossary%20Graphics%20wide.avif"
                alt="Diverse group of young people"
                className="object-contain w-[422px] h-auto"
              />
            </div>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-16">
            <div className="bg-[#f9f9f7] rounded-[12px] p-8 lg:p-10 flex flex-col justify-between min-h-[360px]">
              <div>
                <p className="text-[20px] lg:text-[24px] font-bold text-[#1a1a1a] leading-[1.3] mb-6">
                  &quot;We partner with FirstResume because they are the most seamless CV polishing tool in the market empowered by AI&quot;
                </p>
                <a href="#" className="text-[#0099ff] text-[16px] font-semibold hover:underline inline-block mb-6">
                  Read more
                </a>
              </div>
              <div className="mt-auto">
                <img
                  src="https://cdn.prod.website-files.com/67065b18171e78a558433e90/68de3ca77db09da719256750_CUHK%20MBA%20logo.png"
                  alt="CUHK MBA Programme"
                  className="h-[40px] w-auto object-contain opacity-80"
                />
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <div className="bg-[#f9f9f7] rounded-[12px] p-8 flex flex-col justify-between flex-1">
                <p className="text-[16px] lg:text-[18px] text-[#1a1a1a] leading-[1.5] mb-6">
                  &quot;Tried chatgpt for weeks and got zero interviews... FirstResume got me 3 callbacks in the first month?? actually sounds like me and takes 2 mins. worth every $$&quot;
                </p>
                <div>
                  <div className="text-[16px] font-bold text-[#1a1a1a]">Sarah</div>
                  <div className="text-[14px] text-[#666666]">Product Manager @ Google</div>
                </div>
              </div>
              <div className="bg-[#f9f9f7] rounded-[12px] p-8 flex flex-col justify-between flex-1">
                <p className="text-[16px] lg:text-[18px] text-[#1a1a1a] leading-[1.5] mb-6">
                  &quot;Been using FirstResume for the past month and wow... applied to 40 jobs already and got 4 interviews! Usually I&apos;d spend forever tweaking each resume but this does it so much better than I could.&quot;
                </p>
                <div>
                  <div className="text-[16px] font-bold text-[#1a1a1a]">Michael</div>
                  <div className="text-[14px] text-[#666666]">Business Analyst @ PwC</div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            <div className="bg-[#f9f9f7] py-8 rounded-[12px] text-center border border-[#e5e5e5]">
              <div className="text-[32px] font-extrabold text-[#1a1a1a] leading-none mb-1">562,192</div>
              <div className="text-[14px] text-[#666666] font-medium uppercase tracking-wider">Users</div>
            </div>
            <div className="bg-[#f9f9f7] py-8 rounded-[12px] text-center border border-[#e5e5e5]">
              <div className="text-[32px] font-extrabold text-[#1a1a1a] leading-none mb-1">4.9/5</div>
              <div className="text-[14px] text-[#666666] font-medium uppercase tracking-wider">Rating</div>
            </div>
            <div className="bg-[#f9f9f7] py-8 rounded-[12px] text-center border border-[#e5e5e5]">
              <div className="text-[32px] font-extrabold text-[#1a1a1a] leading-none mb-1">39</div>
              <div className="text-[14px] text-[#666666] font-medium uppercase tracking-wider">Countries</div>
            </div>
            <div className="bg-[#f9f9f7] py-8 rounded-[12px] text-center border border-[#e5e5e5]">
              <div className="text-[32px] font-extrabold text-[#1a1a1a] leading-none mb-1">625,000+</div>
              <div className="text-[14px] text-[#666666] font-medium uppercase tracking-wider">Job applications</div>
            </div>
          </div>

          <div className="flex justify-center">
            <a
              href="https://app.firstresume.ai"
              className="bg-[#1a1a1a] text-white px-8 py-4 rounded-full text-[16px] font-bold hover:scale-105 transition-transform duration-200"
            >
              See for yourself
            </a>
          </div>
        </div>
      </section>

      {/* ===== MORE THAN A COVER LETTER ===== */}
      <section className="bg-white py-[80px] md:py-[100px]">
        <div className="container mx-auto max-w-[1200px] px-6">
          <div className="mb-12">
            <p className="text-[#0099FF] text-[14px] font-semibold mb-4 tracking-tight">
              Simply brilliant.
            </p>
            <h2 className="text-[32px] md:text-[42px] font-extrabold text-[#1A1A1A] leading-[1.2] mb-6 max-w-[800px]">
              More than a cover letter generator.{" "}
              <br className="hidden md:block" />
              An AI Job Hunt Agent.
            </h2>
            <p className="text-[#666666] text-[18px] leading-[1.6] max-w-[700px]">
              FirstResume is the most intelligent AI in the market that automates every step of your application while giving you personalised insights to maximise your chances with minimal effort.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            <div className="bg-[#F9F9F7] rounded-[12px] p-8 md:p-10 flex flex-col justify-between">
              <div>
                <h3 className="text-[24px] font-bold text-[#1A1A1A] mb-4">End-to-End Solution.</h3>
                <p className="text-[#666666] text-[18px] leading-[1.6] mb-8">
                  Prepares everything you possibly need with your job application in a one-click streamline experience.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-4 py-2 rounded-full text-[13px] font-semibold bg-[#E8F4FD] text-[#0099FF] border border-[#B8DFFB]">AI Resume Builder</span>
                  <span className="px-4 py-2 rounded-full text-[13px] font-semibold bg-[#FDE8E8] text-[#DC2626] border border-[#FBBBB8]">Cover Letter Generator</span>
                  <span className="px-4 py-2 rounded-full text-[13px] font-semibold bg-[#F3F4F6] text-[#6B7280] border border-[#D1D5DB]">Interview Preparation</span>
                  <span className="px-4 py-2 rounded-full text-[13px] font-semibold bg-[#FEF9E7] text-[#B45309] border border-[#FDE68A]">Compatibility Analysis</span>
                  <span className="px-4 py-2 rounded-full text-[13px] font-semibold bg-[#E8F4FD] text-[#0099FF] border border-[#B8DFFB]">AI Job Application Tracker</span>
                  <span className="px-4 py-2 rounded-full text-[13px] font-semibold bg-[#F3F4F6] text-[#6B7280] border border-[#D1D5DB]">and more ...</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-8">
              <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-8">
                <h3 className="text-[22px] font-bold text-[#1A1A1A] mb-3">As Thoughtful As A Human.</h3>
                <p className="text-[#666666] text-[16px] leading-[1.6]">
                  FirstResume gives you human-level analysis and feedback, and guide that catches what you missed for perfect applications.
                </p>
              </div>
              <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-8">
                <h3 className="text-[22px] font-bold text-[#1A1A1A] mb-3">Perfectly Tailored, Every Time.</h3>
                <p className="text-[#666666] text-[16px] leading-[1.6]">
                  Analyzes each job and highlights your most relevant experiences that perfectly match what employers want.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <img
              src="https://cdn.prod.website-files.com/67065b18171e78a558433e90/67d92b140562f386df7fd462_FR%20Graphics%20(2).avif"
              alt="Person at desk illustration"
              className="w-[200px] h-auto mb-8"
            />
            <a
              href="https://app.firstresume.ai"
              className="bg-black text-white text-[16px] font-semibold px-8 py-4 rounded-full hover:opacity-90 transition-all"
            >
              Experience the magic
            </a>
          </div>
        </div>
      </section>

      {/* ===== FEATURES GRID ===== */}
      <section className="bg-white py-[80px] lg:py-[120px] px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <p className="text-[#0099ff] text-[14px] font-semibold tracking-wide uppercase mb-3">
              Features
            </p>
            <h2 className="text-[32px] md:text-[42px] font-extrabold leading-[1.2] tracking-[-0.02em] text-[#1a1a1a] mb-4">
              Everything you need to land your dream job.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {features.map((feature, index) => (
              <div key={index} className="flex flex-col items-start">
                <div className="mb-4 h-[40px] flex items-center">
                  <img src={feature.icon} alt={feature.title} className="h-[36px] w-auto" />
                </div>
                <h3 className="text-[18px] font-bold leading-[1.3] text-[#1a1a1a] mb-2">
                  {feature.title}
                </h3>
                <p className="text-[#666666] text-[15px] leading-[1.5] mb-4">
                  {feature.description}
                </p>
                <a href="https://app.firstresume.ai" className="text-[#0099ff] text-[14px] font-semibold hover:underline">
                  Learn more
                </a>
              </div>
            ))}
          </div>

          <div className="mt-16 flex justify-center">
            <a
              href="https://app.firstresume.ai"
              className="inline-flex items-center justify-center bg-[#111111] text-white px-8 py-[14px] rounded-full font-semibold text-[16px] transition-opacity hover:opacity-90"
            >
              Get Started Today
            </a>
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="bg-[#f8f7f5] py-[80px] md:py-[120px]">
        <div className="container mx-auto max-w-[1200px] px-6">
          <h2 className="text-[32px] md:text-[42px] font-bold text-black mb-12 text-center">
            Frequently Asked Questions
          </h2>

          <div className="flex flex-col gap-4">
            {coverLetterFaqItems.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-[20px] border border-[#e5e7eb] overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 md:p-8 text-left cursor-pointer"
                >
                  <h3 className="text-[17px] md:text-[19px] font-bold text-black pr-8 leading-[1.4]">
                    {item.question}
                  </h3>
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full bg-black flex items-center justify-center transition-transform duration-300 ${openFaq === index ? "rotate-45" : ""}`}>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M7 1V13M1 7H13" stroke="white" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaq === index ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"}`}>
                  <div className="px-6 md:px-8 pb-6 md:pb-8">
                    <div className="text-[15px] md:text-[16px] leading-[1.7] text-[#666666] whitespace-pre-line">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="bg-white py-[80px] md:py-[120px]">
        <div className="container mx-auto max-w-[1200px] px-6 text-center">
          <h2 className="text-[36px] md:text-[52px] font-extrabold text-[#1a1a1a] leading-[1.1] tracking-[-0.02em] mb-8">
            Your success begins here.
          </h2>
          <a
            href="https://app.firstresume.ai"
            className="bg-[#1a1a1a] text-white px-10 py-4 rounded-full text-[16px] font-bold hover:scale-105 transition-transform duration-200 inline-block mb-12"
          >
            Get Started Now
          </a>
          <div className="max-w-[900px] mx-auto rounded-[16px] overflow-hidden shadow-2xl">
            <img
              src="https://cdn.prod.website-files.com/67065b18171e78a558433e90/6744de2b0694687834a89764_screely-1732566504498.png"
              alt="FirstResume dashboard"
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>
    </>
  );
}
