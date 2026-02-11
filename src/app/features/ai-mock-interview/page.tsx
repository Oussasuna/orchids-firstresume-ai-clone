"use client";

import React, { useState } from "react";
import Link from "next/link";

const faqItems = [
  {
    question: "What is the AI Mock Interview?",
    answer: "The AI Mock Interview is a feature that simulates real job interviews using artificial intelligence. It generates role-specific questions based on the job you're applying for, helping you practice and prepare effectively.",
  },
  {
    question: "How does it work?",
    answer: "Simply find a job match in your dashboard, click to start a mock interview, and our AI will generate relevant questions for that specific role. You can answer them at your own pace and receive instant feedback.",
  },
  {
    question: "Can I choose different roles or positions?",
    answer: "Yes! The AI Mock Interview is tailored to each job match in your dashboard. Every interview simulation is customized based on the specific role, company, and job requirements.",
  },
  {
    question: "Do I get feedback instantly?",
    answer: "Yes, you receive instant feedback after each answer. The AI evaluates your responses and provides suggestions to help you improve your interview performance.",
  },
  {
    question: "How can I start an AI Mock Interview?",
    answer: "Log in to your FirstResume dashboard, find a job match that interests you, and click the Mock Interview button. It's that simple — you can practice as many times as you need.",
  },
];

export default function AiMockInterviewPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="bg-[#F5F7FA] min-h-screen pt-[100px]">
      {/* Coming Soon Badge */}
      <div className="flex justify-center mb-6">
        <span className="inline-flex items-center bg-gradient-to-r from-[#ff6b6b] to-[#ee5a24] text-white text-[13px] font-bold px-5 py-2 rounded-full shadow-md uppercase tracking-wider">
          <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          Coming Soon
        </span>
      </div>

      {/* Decorative elements */}
      <div className="relative max-w-[900px] mx-auto px-6 text-center">
        {/* Floating decorative shapes */}
        <div className="absolute top-0 left-10 w-16 h-16 opacity-20">
          <div className="grid grid-cols-4 gap-1">
            {Array.from({ length: 16 }).map((_, i) => (
              <div key={i} className="w-2 h-2 bg-teal-500 rounded-full" />
            ))}
          </div>
        </div>
        <div className="absolute top-20 right-16">
          <svg width="40" height="40" viewBox="0 0 40 40" className="text-teal-400 opacity-40">
            <path d="M20 5 C25 15, 35 15, 35 20 C35 25, 25 35, 20 35 C15 35, 5 25, 5 20 C5 15, 15 5, 20 5" fill="currentColor" />
          </svg>
        </div>
        <div className="absolute top-40 right-20">
          <svg width="50" height="20" viewBox="0 0 50 20" className="text-rose-400 opacity-50">
            <path d="M0 10 Q12.5 0, 25 10 Q37.5 20, 50 10" fill="none" stroke="currentColor" strokeWidth="3" />
          </svg>
        </div>

        <h1 className="text-[36px] md:text-[48px] font-extrabold text-[#1a1a1a] leading-[1.12] mb-6">
          AI Mock Interview
        </h1>
        <p className="text-[#555] text-[16px] md:text-[18px] max-w-[680px] mx-auto mb-8 leading-relaxed">
          Enhance your interview preparation with the AI Mock Interview, available directly in your FirstResume dashboard. For every job match, you can instantly launch a simulated interview tailored to the role you are applying for. Answer role-specific and behavioral questions, practice as many times as you need, and receive instant feedback to refine your skills.
        </p>
        <Link
          href="https://app.firstresume.ai"
          className="inline-flex items-center bg-[#1a1a1a] text-white px-8 py-3.5 rounded-full font-semibold text-[15px] hover:bg-[#333] transition-colors"
        >
          Start today
        </Link>
      </div>

      {/* How It Works */}
      <section className="max-w-[800px] mx-auto px-6 py-20 text-center">
        <h2 className="text-[32px] md:text-[40px] font-extrabold text-[#1a1a1a] mb-3">
          How It Works
        </h2>
        <p className="text-[#777] text-[15px] mb-14">
          Follow these simple steps to start your AI Mock Interview and get instant feedback tailored to your job matches.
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

      {/* FAQ */}
      <section className="max-w-[700px] mx-auto px-6 pb-20">
        <h2 className="text-[32px] font-extrabold text-[#1a1a1a] text-center mb-2">
          Have questions?
        </h2>
        <p className="text-[#777] text-[14px] text-center mb-10">
          We&apos;ve got answers. Find more on our{" "}
          <a href="https://app.firstresume.ai" className="underline text-[#555]">support page</a>.
        </p>

        <div className="space-y-3">
          {faqItems.map((item, i) => (
            <div key={i} className="bg-white rounded-lg border border-[#e5e5e5] overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left"
              >
                <span className="text-[15px] font-semibold text-[#1a1a1a]">
                  {openFaq === i ? "▾" : "▸"} {item.question}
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

      {/* Final CTA */}
      <section className="bg-[#F0F2F5] py-16 text-center px-6">
        <div className="w-10 h-10 rounded-full bg-[#d1d5db] flex items-center justify-center mx-auto mb-6">
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="text-white"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" /></svg>
        </div>
        <h2 className="text-[28px] md:text-[36px] font-extrabold text-[#1a1a1a] mb-6">
          FirstResume Helps <span className="underline decoration-[#FFD700] decoration-4 underline-offset-4">You</span> Find A Job Faster
        </h2>
        <Link
          href="https://app.firstresume.ai"
          className="inline-flex items-center bg-[#1a1a1a] text-white px-8 py-3.5 rounded-full font-semibold text-[15px] hover:bg-[#333] transition-colors"
        >
          Join the FirstResume community &nbsp;&rarr;
        </Link>
      </section>
    </div>
  );
}
