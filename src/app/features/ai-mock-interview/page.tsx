"use client";

import React, { useState } from "react";
import Link from "next/link";

const faqItems = [
  {
    question: "What is the AI Mock Interview?",
    answer:
      "The AI Mock Interview is a FirstResume feature available for every job match you receive. Whenever you find a position that matches your profile, you can start a mock interview tailored to that specific role and get instant feedback to improve your performance.",
  },
  {
    question: "How does it work?",
    answer:
      "For every job match in your dashboard, you'll see an option to launch a mock interview. You answer role-specific and behavioral questions, and the AI provides feedback on your responses.",
  },
  {
    question: "Can I choose different roles or positions?",
    answer:
      "Yes! The AI Mock Interview is tailored to each job match in your dashboard. Every interview simulation is customized based on the specific role, company, and job requirements.",
  },
  {
    question: "Do I get feedback instantly?",
    answer:
      "Yes, you receive instant feedback after each answer. The AI evaluates your responses and provides suggestions to help you improve your interview performance.",
  },
  {
    question: "How can I start an AI Mock Interview?",
    answer:
      "Log in to your FirstResume dashboard, find a job match that interests you, and click the Mock Interview button. It's that simple — you can practice as many times as you need.",
  },
];

export default function AiMockInterviewPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="bg-[#F5F7FA] min-h-screen pt-[100px]">
      {/* ─── Coming Soon Badge (top-left, tilted, with megaphone) ─── */}
      <div className="max-w-[1100px] mx-auto px-6 relative">
        <div className="inline-flex items-center -rotate-6 origin-center">
          <div className="relative bg-gradient-to-r from-[#ff6b35] to-[#ee3a24] text-white rounded-xl px-5 py-3 shadow-lg">
            {/* Megaphone icon */}
            <svg className="absolute -left-3 -top-3 w-10 h-10 text-[#ff6b35] drop-shadow-md" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18 8a3 3 0 013 3v2a3 3 0 01-3 3v1a1 1 0 01-1.447.894L7 13.236V10.764l9.553-4.658A1 1 0 0118 7v1zM6 10H4a2 2 0 00-2 2v0a2 2 0 002 2h2v-4z" />
              <path d="M7 14v3a2 2 0 002 2h0a2 2 0 001.732-1L7 14z" opacity="0.7" />
            </svg>
            <div className="ml-5">
              <span className="text-[10px] font-bold uppercase tracking-[0.15em] block leading-none">Coming</span>
              <span className="text-[18px] font-extrabold uppercase tracking-wider leading-none">Soon</span>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Hero with decorative shapes ─── */}
      <div className="relative max-w-[900px] mx-auto px-6 text-center py-12">
        {/* Teal dots cluster - top left */}
        <div className="absolute top-0 left-4 md:left-10 w-16 h-16 opacity-30">
          <div className="grid grid-cols-4 gap-1">
            {Array.from({ length: 16 }).map((_, i) => (
              <div key={`dot-${i}`} className="w-2 h-2 bg-teal-500 rounded-full" />
            ))}
          </div>
        </div>

        {/* Pink zigzag - bottom left */}
        <div className="absolute bottom-16 left-4 md:left-8 opacity-50">
          <svg width="40" height="30" viewBox="0 0 40 30">
            <path d="M0 15 L8 5 L16 15 L24 5 L32 15 L40 5" fill="none" stroke="#f472b6" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>

        {/* Teal wavy lines - top right */}
        <div className="absolute top-8 right-4 md:right-12 opacity-40">
          <svg width="50" height="30" viewBox="0 0 50 30">
            <path d="M0 10 Q12.5 0, 25 10 Q37.5 20, 50 10" fill="none" stroke="#2dd4bf" strokeWidth="2.5" />
            <path d="M0 20 Q12.5 10, 25 20 Q37.5 30, 50 20" fill="none" stroke="#2dd4bf" strokeWidth="2.5" />
          </svg>
        </div>

        {/* Pink squiggle - bottom right */}
        <div className="absolute bottom-20 right-4 md:right-10 opacity-50">
          <svg width="50" height="20" viewBox="0 0 50 20">
            <path d="M0 10 C5 0, 10 20, 15 10 C20 0, 25 20, 30 10 C35 0, 40 20, 45 10" fill="none" stroke="#f472b6" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>

        {/* Blue diamond icon near title */}
        <div className="inline-block mb-4">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="#3b82f6">
            <path d="M10 0L13 7L20 10L13 13L10 20L7 13L0 10L7 7L10 0Z" />
          </svg>
        </div>

        <h1 className="text-[36px] md:text-[48px] font-extrabold text-[#1a1a1a] leading-[1.12] mb-6">
          AI Mock Interview
        </h1>
        <p className="text-[#555] text-[15px] md:text-[17px] max-w-[700px] mx-auto mb-8 leading-relaxed">
          Enhance your Interview preparation with the AI Mock Interview, available directly in
          your FirstResume dashboard. For every job match, you can instantly launch a simulated
          interview tailored to the role you are applying for. Answer role-specific and behavioral
          questions, practice as many times as you need, and receive instant feedback to refine
          your skills. With this feature, you build confidence, improve your responses, and
          increase your chances of success in real interviews.
        </p>
        <Link
          href="https://app.firstresume.ai"
          className="inline-flex items-center bg-[#1a1a1a] text-white px-8 py-3.5 rounded-full font-semibold text-[15px] hover:bg-[#333] transition-colors"
        >
          Start today
        </Link>
      </div>

      {/* ─── How It Works ─── */}
      <section className="max-w-[800px] mx-auto px-6 py-20 text-center">
        <h2 className="text-[32px] md:text-[40px] font-extrabold text-[#1a1a1a] mb-3">
          How It Works
        </h2>
        <p className="text-[#777] text-[15px] mb-14 max-w-[560px] mx-auto">
          Follow these simple steps to start your AI Mock Interview and get instant feedback
          tailored to your job matches.
        </p>

        {/* Steps with connected circles */}
        <div className="flex items-start justify-center gap-0">
          {[
            { num: 1, text: "Log in to your FirstResume account to access your dashboard" },
            { num: 2, text: "Find the job match that interests you" },
            { num: 3, text: "Start your AI Mock Interview and practice for success" },
          ].map((step, i) => (
            <div key={step.num} className="flex items-start">
              <div className="flex flex-col items-center w-[180px] md:w-[220px]">
                <div className="w-12 h-12 rounded-full bg-[#2B7A78] text-white flex items-center justify-center text-[18px] font-bold mb-4">
                  {step.num}
                </div>
                <p className="text-[#555] text-[14px] leading-snug px-2">{step.text}</p>
              </div>
              {i < 2 && (
                <div className="flex-shrink-0 mt-6 w-12 md:w-16">
                  <div className="h-[2px] bg-[#2B7A78] w-full" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="https://app.firstresume.ai"
            className="inline-flex items-center bg-[#1a1a1a] text-white px-8 py-3.5 rounded-full font-semibold text-[15px] hover:bg-[#333] transition-colors"
          >
            Start today
          </Link>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="max-w-[700px] mx-auto px-6 pb-20">
        <h2 className="text-[32px] font-extrabold text-[#1a1a1a] text-center mb-2">
          Have questions?
        </h2>
        <p className="text-[#777] text-[14px] text-center mb-10">
          We&apos;ve got answers. Find more on our{" "}
          <a href="https://app.firstresume.ai" className="underline text-[#2563eb]">
            support page
          </a>
          .
        </p>

        <div className="space-y-3">
          {faqItems.map((item, i) => (
            <div key={i} className="bg-white rounded-lg border border-[#e5e5e5] overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left"
              >
                <span className="text-[15px] font-semibold text-[#1a1a1a]">
                  {openFaq === i ? "\u25BE" : "\u25B8"} {item.question}
                </span>
              </button>
              {openFaq === i && (
                <div className="px-6 pb-4">
                  <p className="text-[#666] text-[14px] leading-relaxed">{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ─── Final CTA ─── */}
      <section className="bg-[#eef0f4] py-16 text-center px-6">
        <div className="w-12 h-12 rounded-full bg-[#c8cdd5] flex items-center justify-center mx-auto mb-5">
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="text-white">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </div>
        <h2 className="text-[24px] md:text-[32px] font-extrabold text-[#1a1a1a] mb-6">
          FirstResume Helps You Find A Job Faster
        </h2>
        <Link
          href="https://app.firstresume.ai"
          className="inline-flex items-center bg-[#1a1a1a] text-white px-8 py-3.5 rounded-full font-semibold text-[15px] hover:bg-[#333] transition-colors"
        >
          Get Started Now
        </Link>
      </section>
    </div>
  );
}
