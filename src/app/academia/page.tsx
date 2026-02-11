"use client";

import React, { useState } from "react";
import { Star, Check, ChevronDown, ChevronRight, ExternalLink, Play, Sparkles, HandshakeIcon, CheckCircle } from "lucide-react";

/* ───────── SVG Illustrations (hand-drawn style placeholders) ───────── */

function StudentIllustrations() {
  // 4 diverse cartoon student faces in hand-drawn style
  return (
    <div className="flex items-center justify-center gap-3 mb-6">
      {[
        { hair: "#2D2D2D", skin: "#F4C7A3", accessory: "glasses" },
        { hair: "#8B4513", skin: "#8D5524", accessory: "cap" },
        { hair: "#FFD700", skin: "#FFDBB4", accessory: "none" },
        { hair: "#1A1A1A", skin: "#C68642", accessory: "headband" },
      ].map((s, i) => (
        <svg key={i} width="52" height="52" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="26" cy="26" r="24" fill={s.skin} stroke="#1a1a1a" strokeWidth="2" />
          {/* Hair */}
          <path d={i % 2 === 0 ? "M8 20 Q26 2 44 20" : "M10 18 Q26 6 42 18 L42 12 Q26 0 10 12Z"} fill={s.hair} stroke="#1a1a1a" strokeWidth="1.5" />
          {/* Eyes */}
          <circle cx="18" cy="26" r="2.5" fill="#1a1a1a" />
          <circle cx="34" cy="26" r="2.5" fill="#1a1a1a" />
          {/* Smile */}
          <path d="M18 34 Q26 40 34 34" stroke="#1a1a1a" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Accessory */}
          {s.accessory === "glasses" && (
            <>
              <circle cx="18" cy="26" r="5" stroke="#1a1a1a" strokeWidth="1.5" fill="none" />
              <circle cx="34" cy="26" r="5" stroke="#1a1a1a" strokeWidth="1.5" fill="none" />
              <line x1="23" y1="26" x2="29" y2="26" stroke="#1a1a1a" strokeWidth="1.5" />
            </>
          )}
          {s.accessory === "cap" && (
            <path d="M6 20 L46 20 L44 16 Q26 8 8 16Z" fill="#0099ff" stroke="#1a1a1a" strokeWidth="1.5" />
          )}
          {s.accessory === "headband" && (
            <rect x="8" y="16" width="36" height="4" rx="2" fill="#FF6B6B" stroke="#1a1a1a" strokeWidth="1" />
          )}
        </svg>
      ))}
    </div>
  );
}

function StudentGridIllustration() {
  const faces = [
    { hair: "#2D2D2D", skin: "#F4C7A3" },
    { hair: "#8B4513", skin: "#8D5524" },
    { hair: "#FFD700", skin: "#FFDBB4" },
    { hair: "#1A1A1A", skin: "#C68642" },
    { hair: "#654321", skin: "#F4C7A3" },
    { hair: "#2D2D2D", skin: "#FFDBB4" },
    { hair: "#8B4513", skin: "#C68642" },
    { hair: "#1A1A1A", skin: "#8D5524" },
    { hair: "#FFD700", skin: "#F4C7A3" },
  ];
  return (
    <div className="grid grid-cols-3 gap-3">
      {faces.map((f, i) => (
        <svg key={i} width="64" height="64" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="26" cy="26" r="24" fill="white" stroke="#1a1a1a" strokeWidth="2" />
          <path d={i % 3 === 0 ? "M8 20 Q26 2 44 20" : i % 3 === 1 ? "M10 18 Q26 6 42 18 L42 12 Q26 0 10 12Z" : "M6 22 Q26 4 46 22"} fill="none" stroke="#1a1a1a" strokeWidth="2" />
          <circle cx="18" cy="26" r="2" fill="#1a1a1a" />
          <circle cx="34" cy="26" r="2" fill="#1a1a1a" />
          <path d="M18 34 Q26 40 34 34" stroke="#1a1a1a" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      ))}
    </div>
  );
}

function DrSabrinaIllustration() {
  return (
    <svg width="180" height="220" viewBox="0 0 180 220" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Body */}
      <rect x="50" y="130" width="80" height="80" rx="12" fill="#F0F0F0" stroke="#1a1a1a" strokeWidth="2" />
      {/* Neck */}
      <rect x="78" y="118" width="24" height="20" fill="#F4C7A3" stroke="#1a1a1a" strokeWidth="2" />
      {/* Head */}
      <ellipse cx="90" cy="75" rx="40" ry="48" fill="#F4C7A3" stroke="#1a1a1a" strokeWidth="2" />
      {/* Hair */}
      <path d="M50 60 Q55 20 90 18 Q125 20 130 60 L130 50 Q125 10 90 8 Q55 10 50 50Z" fill="#1A1A1A" stroke="#1a1a1a" strokeWidth="2" />
      <path d="M50 60 L48 90" stroke="#1A1A1A" strokeWidth="6" strokeLinecap="round" />
      <path d="M130 60 L132 90" stroke="#1A1A1A" strokeWidth="6" strokeLinecap="round" />
      {/* Eyes */}
      <ellipse cx="75" cy="72" rx="4" ry="3" fill="#1a1a1a" />
      <ellipse cx="105" cy="72" rx="4" ry="3" fill="#1a1a1a" />
      {/* Glasses */}
      <rect x="63" y="64" width="24" height="16" rx="8" stroke="#1a1a1a" strokeWidth="1.5" fill="none" />
      <rect x="93" y="64" width="24" height="16" rx="8" stroke="#1a1a1a" strokeWidth="1.5" fill="none" />
      <line x1="87" y1="72" x2="93" y2="72" stroke="#1a1a1a" strokeWidth="1.5" />
      {/* Smile */}
      <path d="M78 92 Q90 102 102 92" stroke="#1a1a1a" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Collar */}
      <path d="M68 138 L90 155 L112 138" stroke="#1a1a1a" strokeWidth="2" fill="none" />
    </svg>
  );
}

function VideoCharacterIllustration() {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-auto mb-4">
      <circle cx="40" cy="32" r="20" fill="#F4C7A3" stroke="#1a1a1a" strokeWidth="2" />
      <path d="M20 24 Q40 4 60 24" fill="#2D2D2D" stroke="#1a1a1a" strokeWidth="2" />
      <circle cx="34" cy="32" r="2" fill="#1a1a1a" />
      <circle cx="46" cy="32" r="2" fill="#1a1a1a" />
      <path d="M34 40 Q40 46 46 40" stroke="#1a1a1a" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Body */}
      <rect x="25" y="52" width="30" height="24" rx="6" fill="#0099ff" stroke="#1a1a1a" strokeWidth="2" />
      {/* Arms pointing */}
      <line x1="25" y1="58" x2="10" y2="70" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" />
      <line x1="55" y1="58" x2="70" y2="70" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/* ───────── University Logos (grayscale text placeholders) ───────── */
const universityLogos = [
  "Imperial College London",
  "The University of Hong Kong",
  "HKU Business School",
  "MBA (CUHK)",
  "The Education University of Hong Kong",
  "Hong Kong Baptist University",
  "The Hong Kong Polytechnic University",
  "Graphic Era University",
];

/* ───────── Feature Cards Data ───────── */
const featureCards = [
  { title: "AI auto add job", desc: "Tell AI the job you want to apply to (or search on FirstResume), AI does the rest.", color: "bg-blue-50", accent: "border-blue-400" },
  { title: "Auto job summarisation", desc: "FirstResume automatically extracts all the important information.", color: "bg-green-50", accent: "border-green-400" },
  { title: "Compatibility analysis", desc: "Analyzes how compatible you are with the job and how to improve.", color: "bg-purple-50", accent: "border-purple-400", stat: "86%" },
  { title: "AI resume builder", desc: "AI edits your resume with perfect keywords tailored to the job.", color: "bg-blue-100", accent: "border-blue-500" },
  { title: "Cover letter generator", desc: "Personalised cover letter based on your profile and the job you are applying to.", color: "bg-pink-50", accent: "border-pink-400" },
  { title: "Outreach email writer", desc: "Outreach and follow up emails for when you apply through email.", color: "bg-yellow-50", accent: "border-yellow-400" },
  { title: "AI company research", desc: "The latest news and information about the company that you are applying to.", color: "bg-blue-50", accent: "border-blue-400" },
  { title: "Interview prep", desc: "Job specific interview questions that you will likely be asked.", color: "bg-pink-100", accent: "border-pink-500" },
  { title: "Action checklist", desc: "A step-by-step guide for each stage of your job application.", color: "bg-orange-50", accent: "border-orange-400" },
  { title: "Auto application tracker", desc: "All your job applications will be neatly saved in a dashboard.", color: "bg-gray-50", accent: "border-gray-400" },
  { title: "Career pathfinder", desc: "Career Pathfinder is here to give you some ideas if you are confused.", color: "bg-purple-50", accent: "border-purple-400" },
  { title: "Job role explanation", desc: "AI researches details that you need to know about the job position.", color: "bg-purple-100", accent: "border-purple-500" },
];

/* ───────── FAQ Data ───────── */
const faqData = [
  {
    q: "Why do I need tailored job applications? Isn't one general resume enough?",
    a: "In today's competitive job market, a one-size-fits-all resume rarely stands out. Employers and Applicant Tracking Systems (ATS) look for specific keywords and qualifications that match the job description. A tailored application demonstrates genuine interest in the role, addresses specific requirements, improves relevance to the position, and significantly increases your chances of getting an interview. By customising each application, you show employers you've taken the time to understand their needs.",
  },
  {
    q: "Is it cheating? Will my employer know?",
    a: "Not at all! FirstResume is a presentation tool that helps you present your existing skills and experience in the best possible way. We don't add false information or fabricate experiences. Think of it like having a professional career coach helping you articulate your strengths. Employers appreciate well-crafted applications — it shows professionalism and attention to detail.",
  },
  {
    q: "Can I use FirstResume for different industries or job types?",
    a: "Yes, absolutely! Our AI adapts to the specific requirements of each job description, regardless of industry. Whether you're applying for roles in finance, technology, healthcare, education, or any other field, FirstResume tailors your application materials to match the specific requirements and language of that industry.",
  },
  {
    q: "How does FirstResumeAI ensure my resume is ATS-friendly?",
    a: "FirstResume uses industry-standard formatting, incorporates appropriate keywords from the job description, and creates a clean, easy-to-read layout that ATS systems can parse effectively. We ensure your resume includes the right section headings, uses compatible file formats, and strategically places keywords to maximise your chances of passing automated screening.",
  },
  {
    q: "Is my data secure?",
    a: "Yes, absolutely. We use bank-level encryption to protect all your personal information and application data. We never share your data with third parties, and you have full control over your information at all times. Your privacy and security are our top priorities.",
  },
  {
    q: "Can I import my existing LinkedIn profile instead of uploading a resume?",
    a: "This feature is coming soon! We're working on LinkedIn profile integration to make it even easier to get started. For now, you can manually input your information or upload your existing resume, and our AI will help optimise it for each application.",
  },
  {
    q: "Can I save different versions of my resume for future use?",
    a: "Yes! You can save multiple versions of your resume, which is great for applying to similar positions in the future. This allows you to maintain tailored versions for different types of roles while keeping a master version as your baseline.",
  },
];

/* ───────── Admin checklist items ───────── */
const adminChecklist = [
  "Student career analytics",
  "Track student job application progress",
  "Control which student can access the platform",
  "Add exclusive jobs and send to specific students",
  "Download resume to send to employers",
];

/* ═══════════════════════════════════════════════════════════════════ */
/*                           PAGE COMPONENT                          */
/* ═══════════════════════════════════════════════════════════════════ */

export default function AcademiaPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <main className="pt-[90px]">
      {/* ───────── SECTION 1: HERO ───────── */}
      <section className="py-20 md:py-28 text-center px-6">
        <div className="max-w-[900px] mx-auto">
          <span className="inline-block bg-blue-50 text-[#0099ff] text-[13px] font-semibold px-4 py-1.5 rounded-full mb-6">
            #1 AI Career Tool for Education Institutes
          </span>
          <StudentIllustrations />
          <h1 className="text-[40px] md:text-[56px] font-extrabold text-[#1a1a1a] leading-[1.08] tracking-tight mb-6">
            AI Career Platform that Maximises Student Employability.
          </h1>
          <p className="text-[16px] md:text-[18px] text-[#666] leading-relaxed max-w-[700px] mx-auto mb-8">
            Help your students with personalised career planning, global job opportunities, resume writing, job applications and interview preparation while reducing career office workload.
          </p>
          <a
            href="/contact-us"
            className="inline-flex items-center justify-center bg-[#1a1a1a] text-white px-8 py-3.5 rounded-full font-semibold text-[16px] hover:opacity-90 transition-all mb-8"
          >
            Contact us
          </a>
          <p className="text-[13px] text-[#999] mb-8">Trusted by education institutions around the world</p>
          {/* University Logo Bar */}
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8 opacity-50">
            {universityLogos.map((name) => (
              <span key={name} className="text-[11px] md:text-[12px] font-semibold text-[#888] whitespace-nowrap tracking-wide uppercase">
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── SECTION 2: VIDEO EMBED ───────── */}
      <section className="py-16 px-6 bg-[#F9FAFB]">
        <div className="max-w-[800px] mx-auto text-center">
          <VideoCharacterIllustration />
          <div className="relative w-full aspect-video bg-[#E5E7EB] rounded-2xl overflow-hidden shadow-lg flex items-center justify-center cursor-pointer group">
            <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
              <Play className="w-8 h-8 text-[#1a1a1a] ml-1" fill="#1a1a1a" />
            </div>
            <p className="absolute bottom-4 text-[13px] text-[#888]">Career Office Challenges — Video Coming Soon</p>
          </div>
        </div>
      </section>

      {/* ───────── SECTION 3: STATS CARD ───────── */}
      <section className="py-20 px-6">
        <div className="max-w-[1000px] mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-shrink-0">
            <StudentGridIllustration />
          </div>
          <div className="flex-1 bg-[#F5F5F5] rounded-2xl p-8 md:p-10">
            <div className="flex items-start gap-3 mb-8">
              <Star className="w-5 h-5 text-[#0099ff] mt-0.5 flex-shrink-0" />
              <p className="text-[16px] font-semibold text-[#1a1a1a]">
                AI career partner for your students that perfects their job applications.
              </p>
            </div>
            <div className="space-y-6">
              {[
                { value: "1 click", label: "AI resume builder" },
                { value: "1 minute", label: "per job application" },
                { value: "10X", label: "Interview rate" },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center gap-4 border-l-4 border-[#0099ff] pl-4">
                  <span className="text-[28px] md:text-[32px] font-extrabold text-[#1a1a1a]">{stat.value}</span>
                  <span className="text-[14px] text-[#666]">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────── SECTION 4: WHY USE US ───────── */}
      <section className="py-20 px-6 bg-[#F9FAFB]">
        <div className="max-w-[1100px] mx-auto text-center">
          <span className="inline-block bg-blue-50 text-[#0099ff] text-[13px] font-semibold px-4 py-1.5 rounded-full mb-5">
            Why use FirstResume?
          </span>
          <h2 className="text-[32px] md:text-[42px] font-extrabold text-[#1a1a1a] tracking-tight mb-4">
            Maximise student employability.<br className="hidden md:block" /> Minimise career service workload.
          </h2>
          <p className="text-[16px] text-[#666] max-w-[700px] mx-auto mb-12 leading-relaxed">
            With how competitive the job market is nowadays, landing a job is no longer just about who you are, but also how you apply. FirstResume assists your career service team by providing high quality opportunities and applications automations for students 24/7.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {[
              { title: "Transform hours of application work", desc: "Transform hours of application work into minutes, letting AI handle the heavy lifting.", overlay: "bg-orange-400/20", emoji: "⚡" },
              { title: "Higher quality job applications", desc: "Get perfectly tailored applications that showcase your true potential to employers.", overlay: "bg-blue-400/20", emoji: "✨" },
              { title: "Help more students land better jobs", desc: "Help more students land better jobs with applications that improve university reputation.", overlay: "bg-green-400/20", emoji: "🎓" },
              { title: "Scalable support for students", desc: "Provide personalised career guidance to every student without stretching resources thin.", overlay: "bg-yellow-400/20", emoji: "📈" },
            ].map((card) => (
              <div key={card.title} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className={`h-[180px] ${card.overlay} flex items-center justify-center`}>
                  <span className="text-[64px]">{card.emoji}</span>
                </div>
                <div className="p-5 text-left">
                  <h3 className="text-[15px] font-bold text-[#1a1a1a] mb-2">{card.title}</h3>
                  <p className="text-[13px] text-[#666] leading-relaxed">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <a
            href="/contact-us"
            className="inline-flex items-center justify-center bg-[#1a1a1a] text-white px-8 py-3.5 rounded-full font-semibold text-[16px] hover:opacity-90 transition-all"
          >
            Boost results today
          </a>
        </div>
      </section>

      {/* ───────── SECTION 5: UNIVERSITY TESTIMONIAL ───────── */}
      <section className="relative py-24 px-6 bg-[#111] text-white overflow-hidden">
        {/* Background dim overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#111]/95 to-[#222]/90 z-0" />
        <div className="relative z-10 max-w-[900px] mx-auto text-center">
          <span className="inline-block bg-white/10 text-white text-[13px] font-semibold px-4 py-1.5 rounded-full mb-8 border border-white/20">
            University Testimonial
          </span>
          <blockquote className="text-[24px] md:text-[32px] font-bold leading-snug mb-8 max-w-[750px] mx-auto">
            &ldquo;We partner with FirstResume because they are the most seamless CV polishing tool in the market empowered by AI.&rdquo;
          </blockquote>
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center text-[12px] font-bold">
              CUHK
            </div>
            <span className="text-[14px] text-white/80">CUHK MBA Programme</span>
          </div>
        </div>
        {/* Inset photo placeholder */}
        <div className="absolute top-6 right-6 md:top-10 md:right-10 w-[100px] h-[70px] md:w-[160px] md:h-[100px] bg-white/10 rounded-xl border border-white/20 flex items-center justify-center text-[10px] text-white/40 z-10">
          MBA Event
        </div>
      </section>

      {/* ───────── SECTION 6: ACADEMIC SUPPORT ───────── */}
      <section className="py-20 px-6">
        <div className="max-w-[1000px] mx-auto text-center">
          <span className="inline-block bg-blue-50 text-[#0099ff] text-[13px] font-semibold px-4 py-1.5 rounded-full mb-5">
            Academic support
          </span>
          <h2 className="text-[32px] md:text-[42px] font-extrabold text-[#1a1a1a] tracking-tight mb-4">
            Built alongside an academic researcher.
          </h2>
          <p className="text-[16px] text-[#666] max-w-[700px] mx-auto mb-12 leading-relaxed">
            FirstResume makes sure its AI-driven approach to career development aligns with contemporary research on professional advancement and educational technology, with every feature designed with youth development in mind.
          </p>
          <div className="bg-[#F5F5F5] rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center gap-8 text-left">
            <div className="flex-shrink-0">
              <DrSabrinaIllustration />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-[20px] font-bold text-[#1a1a1a]">Dr. Sabrina Su</h3>
                <ExternalLink className="w-4 h-4 text-[#0099ff]" />
              </div>
              <p className="text-[14px] text-[#0099ff] font-medium mb-3">The Education University of Hong Kong</p>
              <p className="text-[14px] text-[#666] leading-relaxed">
                Dr. Sabrina Su holds a PhD in social work and applied psychology, with expertise in career research and practice, generative AI and youth research, and workplace well-being. She currently is an assistant professor in the Department of Social Sciences and Policy Studies in The Education University of Hong Kong.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── SECTION 7: FEATURES SHOWCASE ───────── */}
      <section className="py-20 px-6 bg-[#F9FAFB]">
        <div className="max-w-[1100px] mx-auto text-center">
          <span className="inline-block bg-blue-50 text-[#0099ff] text-[13px] font-semibold px-4 py-1.5 rounded-full mb-5">
            Features
          </span>
          <h2 className="text-[32px] md:text-[42px] font-extrabold text-[#1a1a1a] tracking-tight mb-4">
            Everything your students need to succeed.
          </h2>
          <p className="text-[16px] text-[#666] max-w-[700px] mx-auto mb-12 leading-relaxed">
            FirstResume supercharges your students&apos; career success with industry know-hows and end-to-end automations for every step on their job hunt journey, from search to offer.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {featureCards.map((card) => (
              <div key={card.title} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow text-left">
                <div className={`h-[160px] ${card.color} flex items-center justify-center relative`}>
                  {/* Screenshot placeholder */}
                  <div className="w-[85%] h-[85%] bg-white rounded-lg shadow-sm border border-gray-200 flex items-center justify-center p-3">
                    <div className="w-full h-full bg-gray-50 rounded flex flex-col items-center justify-center gap-1">
                      <div className="w-[60%] h-2 bg-gray-200 rounded" />
                      <div className="w-[80%] h-2 bg-gray-200 rounded" />
                      <div className="w-[40%] h-2 bg-gray-200 rounded" />
                      {card.stat && (
                        <span className="text-[20px] font-extrabold text-[#0099ff] mt-1">{card.stat}</span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-[15px] font-bold text-[#1a1a1a] mb-1.5">{card.title}</h3>
                  <p className="text-[13px] text-[#666] leading-relaxed">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <a
            href="/contact-us"
            className="inline-flex items-center justify-center bg-[#1a1a1a] text-white px-8 py-3.5 rounded-full font-semibold text-[16px] hover:opacity-90 transition-all"
          >
            Give us a call
          </a>
        </div>
      </section>

      {/* ───────── SECTION 8: ADMIN PANEL ───────── */}
      <section className="py-20 px-6">
        <div className="max-w-[1100px] mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block bg-red-50 text-red-500 text-[13px] font-semibold px-4 py-1.5 rounded-full mb-5">
              Admin Panel
            </span>
            <h2 className="text-[32px] md:text-[42px] font-extrabold text-[#1a1a1a] tracking-tight mb-4">
              Manage accounts, view analytics, and add exclusive jobs for students.
            </h2>
            <p className="text-[16px] text-[#666] max-w-[750px] mx-auto leading-relaxed">
              While students get access to their AI career partner, your career service team gets access to an admin panel to manage admin access, view student job application status and analytics, and even able to send them exclusive jobs that your team has sourced yourself.
            </p>
          </div>
          <div className="flex flex-col lg:flex-row gap-10 items-center">
            {/* Left: Admin Dashboard Mockup */}
            <div className="flex-1 space-y-4">
              {/* My Students Table */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
                <h4 className="text-[14px] font-bold text-[#1a1a1a] mb-4">My Students</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-[12px]">
                    <thead>
                      <tr className="border-b border-gray-100">
                        <th className="text-left py-2 text-[#888] font-medium">Name</th>
                        <th className="text-left py-2 text-[#888] font-medium">Email</th>
                        <th className="text-left py-2 text-[#888] font-medium">Applications</th>
                        <th className="text-left py-2 text-[#888] font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { name: "Alice Chen", email: "alice@uni.edu", apps: 12, status: "Active" },
                        { name: "James Lee", email: "james@uni.edu", apps: 8, status: "Active" },
                        { name: "Sarah Kim", email: "sarah@uni.edu", apps: 15, status: "Active" },
                      ].map((s) => (
                        <tr key={s.name} className="border-b border-gray-50">
                          <td className="py-2.5 font-medium text-[#1a1a1a]">{s.name}</td>
                          <td className="py-2.5 text-[#888]">{s.email}</td>
                          <td className="py-2.5 text-[#1a1a1a]">{s.apps}</td>
                          <td className="py-2.5">
                            <span className="bg-green-50 text-green-600 text-[10px] font-semibold px-2 py-0.5 rounded-full">{s.status}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              {/* Analytics Dashboard */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
                <h4 className="text-[14px] font-bold text-[#1a1a1a] mb-4">Analytics Dashboard</h4>
                <div className="grid grid-cols-3 gap-4 mb-4">
                  {[
                    { value: "1,234", label: "Students" },
                    { value: "456", label: "Applications" },
                    { value: "4.3", label: "Rating" },
                  ].map((s) => (
                    <div key={s.label} className="bg-[#F9FAFB] rounded-lg p-3 text-center">
                      <p className="text-[20px] font-extrabold text-[#1a1a1a]">{s.value}</p>
                      <p className="text-[11px] text-[#888]">{s.label}</p>
                    </div>
                  ))}
                </div>
                {/* Mini bar chart */}
                <div className="flex items-end gap-2 h-[60px]">
                  {[40, 65, 50, 80, 55, 70, 90, 60, 75, 85, 45, 70].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-[#0099ff] rounded-t"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>
            {/* Right: Checklist */}
            <div className="flex-1 lg:max-w-[400px]">
              <div className="space-y-5">
                {adminChecklist.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 text-green-600" />
                    </div>
                    <span className="text-[15px] text-[#1a1a1a]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── SECTION 9: CUSTOM FEATURES CTA ───────── */}
      <section className="py-20 px-6 bg-[#1a1a1a]">
        <div className="max-w-[800px] mx-auto text-center">
          <h2 className="text-[28px] md:text-[36px] font-extrabold text-white tracking-tight mb-4">
            Have a feature in mind that we haven&apos;t mentioned? We can customise for you.
          </h2>
          <p className="text-[16px] text-[#999] mb-8 leading-relaxed">
            We totally understand that your university might have a specific use case that you want to address, we offer customised services for our clients at an additional cost to build you the features that fit your students and your team the best.
          </p>
          <a
            href="/contact-us"
            className="inline-flex items-center justify-center bg-white text-[#1a1a1a] px-8 py-3.5 rounded-full font-semibold text-[16px] hover:opacity-90 transition-all"
          >
            Let us know how we can help
          </a>
        </div>
      </section>

      {/* ───────── SECTION 10: HOW TO GET STARTED ───────── */}
      <section className="py-20 px-6">
        <div className="max-w-[1000px] mx-auto text-center">
          <span className="inline-block bg-blue-50 text-[#0099ff] text-[13px] font-semibold px-4 py-1.5 rounded-full mb-5">
            How to get started?
          </span>
          <h2 className="text-[32px] md:text-[42px] font-extrabold text-[#1a1a1a] tracking-tight mb-12">
            Interested? Here is how to get started.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
            {[
              {
                icon: <CheckCircle className="w-8 h-8 text-[#0099ff]" />,
                title: "Confirm the details",
                desc: "Start by filling the enquiry form, our team will reach out and to understand your needs to determine the best plan.",
              },
              {
                icon: <HandshakeIcon className="w-8 h-8 text-[#0099ff]" />,
                title: "Set up in two weeks",
                desc: "Based on your needs and the scale, we will work with your team and set you up in as fast as 2 weeks.",
              },
              {
                icon: <Sparkles className="w-8 h-8 text-[#0099ff]" />,
                title: "We provide training",
                desc: "We provide training for your staff to ensure smooth usage for both your students and your team.",
              },
            ].map((step, i) => (
              <div key={step.title} className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4">
                  {step.icon}
                </div>
                <span className="text-[11px] font-semibold text-[#999] mb-2">STEP {i + 1}</span>
                <h3 className="text-[17px] font-bold text-[#1a1a1a] mb-2">{step.title}</h3>
                <p className="text-[14px] text-[#666] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
          <a
            href="/contact-us"
            className="inline-flex items-center justify-center bg-[#1a1a1a] text-white px-8 py-3.5 rounded-full font-semibold text-[16px] hover:opacity-90 transition-all"
          >
            Leave us a message today!
          </a>
        </div>
      </section>

      {/* ───────── SECTION 11: BLOG PREVIEW ───────── */}
      <section className="py-20 px-6 bg-[#F9FAFB]">
        <div className="max-w-[1100px] mx-auto text-center">
          <span className="inline-block bg-blue-50 text-[#0099ff] text-[13px] font-semibold px-4 py-1.5 rounded-full mb-5">
            While you are here ...
          </span>
          <h2 className="text-[32px] md:text-[42px] font-extrabold text-[#1a1a1a] tracking-tight mb-12">
            Check out our blogs.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[
              { title: "The AI Resume Builder Checklist: Five Features to Look for Beyond ATS Optimization", color: "bg-blue-100" },
              { title: "How to Write a Resume When Your Experience Is Only Freelance or Contract Work", color: "bg-green-100" },
              { title: "CES 2026 Highlights: Booth Conversations Reveal Career Insights and Job Search Trends", color: "bg-purple-100" },
            ].map((blog) => (
              <div key={blog.title} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow text-left">
                <div className={`h-[160px] ${blog.color} flex items-center justify-center`}>
                  <div className="w-[60%] h-[60%] bg-white/60 rounded-lg" />
                </div>
                <div className="p-5">
                  <span className="inline-block bg-blue-50 text-[#0099ff] text-[11px] font-semibold px-3 py-1 rounded-full mb-3">
                    Resume Writing
                  </span>
                  <h3 className="text-[15px] font-bold text-[#1a1a1a] leading-snug">{blog.title}</h3>
                </div>
              </div>
            ))}
          </div>
          <a href="/blog" className="text-[#0099ff] text-[14px] font-semibold hover:underline">
            See more →
          </a>
        </div>
      </section>

      {/* ───────── SECTION 12: NEWSLETTER + DISCORD ───────── */}
      <section className="py-20 px-6">
        <div className="max-w-[1000px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Newsletter */}
          <div className="bg-white rounded-2xl border border-gray-200 p-8">
            <span className="inline-block bg-green-50 text-green-600 text-[12px] font-semibold px-3 py-1 rounded-full mb-4">
              Get updates and career content
            </span>
            <h3 className="text-[22px] font-extrabold text-[#1a1a1a] mb-2">Subscribe to our newsletter</h3>
            <p className="text-[14px] text-[#666] mb-6 leading-relaxed">
              We frequently write blogs that help our community with their career growth! Don&apos;t miss out!
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 border border-gray-200 rounded-full px-4 py-2.5 text-[14px] outline-none focus:border-[#0099ff] transition-colors"
              />
              <button className="bg-[#1a1a1a] text-white px-6 py-2.5 rounded-full text-[14px] font-semibold hover:opacity-90 transition-all">
                Subscribe
              </button>
            </div>
          </div>
          {/* Discord */}
          <div className="bg-white rounded-2xl border border-gray-200 p-8">
            <span className="inline-block bg-blue-50 text-[#0099ff] text-[12px] font-semibold px-3 py-1 rounded-full mb-4">
              Talk to us directly
            </span>
            <h3 className="text-[22px] font-extrabold text-[#1a1a1a] mb-2">Join us on Discord</h3>
            <p className="text-[14px] text-[#666] mb-6 leading-relaxed">
              Discord is where we give updates, offer member exclusive giveaways, and help each other grow on our careers.
            </p>
            <a
              href="https://discord.gg/FXkNtWPG3B"
              className="inline-flex items-center justify-center bg-[#5865F2] text-white px-6 py-2.5 rounded-full text-[14px] font-semibold hover:opacity-90 transition-all"
            >
              Join Server
            </a>
          </div>
        </div>
      </section>

      {/* ───────── SECTION 13: FAQ ───────── */}
      <section className="py-20 px-6 bg-[#F9FAFB]">
        <div className="max-w-[800px] mx-auto">
          <h2 className="text-[36px] md:text-[48px] font-extrabold text-[#E5E7EB] text-center mb-12 tracking-tight">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqData.map((item, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="text-[15px] font-semibold text-[#1a1a1a] pr-4">{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#888] flex-shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5">
                    <p className="text-[14px] text-[#666] leading-relaxed">{item.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── SECTION 14: FINAL CTA ───────── */}
      <section className="py-20 px-6 text-center">
        <h2 className="text-[32px] md:text-[42px] font-extrabold text-[#1a1a1a] tracking-tight mb-6">
          Your students deserve the best future.
        </h2>
        <a
          href="https://app.firstresume.ai"
          className="inline-flex items-center justify-center bg-[#1a1a1a] text-white px-8 py-3.5 rounded-full font-semibold text-[16px] hover:opacity-90 transition-all mb-10"
        >
          Get Started Now
        </a>
        {/* Product screenshot */}
        <div className="max-w-[1000px] mx-auto overflow-hidden rounded-t-[32px] border-x-[12px] border-t-[12px] border-[#9bc4e8] shadow-lg">
          <img
            src="https://cdn.prod.website-files.com/67065b18171e78a558433e90/679237bfb1d8e6c708170e72_landing%20page%20at%20the%20end.avif"
            alt="FirstResume App Interface showing Tailored application for every job"
            className="w-full h-auto block"
          />
        </div>
      </section>
    </main>
  );
}
