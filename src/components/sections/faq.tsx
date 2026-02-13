"use client";

import React, { useState } from "react";
import { ChevronRight } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqData: FAQItem[] = [
    {
      question: "What is the AI Mock Interview?",
      answer:
        "The AI Mock Interview is a Loopcv feature available for every job match you receive. Whenever you find a position that matches your profile, you can start a mock interview tailored to that specific role and get instant feedback to improve your performance.",
    },
    {
      question: "How does it work?",
      answer:
        "For every job match in your dashboard, you’ll see an option to launch a mock interview. You answer role-specific and behavioral questions, and the AI provides feedback on your responses.",
    },
    {
      question: "Can I choose different roles or positions?",
      answer:
        "Yes. Since the mock interview is linked to each match, the questions are always adapted to the specific job role you’ve matched with.",
    },
    {
      question: "Do I get feedback instantly?",
      answer:
        "Yes. As soon as you complete the mock interview, you receive instant feedback highlighting your strengths and suggesting areas for improvement.",
    },
    {
      question: "How can I start an AI Mock Interview?",
      answer:
        "It’s simple — for every job match you have in Loopcv, there is a button to start a mock interview. Just click it, practice your answers, and get instant feedback without leaving your match view.",
    },
  ];

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white py-[100px]">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-[40px] text-center">
          <h2 className="mb-4 text-[36px] font-bold leading-[1.3] text-black">
            Have questions?
          </h2>
          <p className="mx-auto max-w-[65ch] text-[18px] leading-[1.6] text-[#555555]">
            We’ve got answers. Find more on our{" "}
            <a
              href="https://www.loopcv.pro/help"
              className="font-semibold text-[#4a90e2] transition-colors hover:opacity-80"
            >
              support page
            </a>
            .
          </p>
        </div>

        <div className="mx-auto max-w-[800px]">
          {faqData.map((item, index) => (
            <div
              key={index}
              className="mb-3 overflow-hidden rounded-[10px] border border-[#e1e8ed] bg-white transition-all duration-200"
            >
              <button
                onClick={() => toggleAccordion(index)}
                className="flex w-full items-center px-5 py-5 text-left transition-colors hover:bg-[#f4f7fa]"
              >
                <span
                  className={`mr-3 transform transition-transform duration-200 ${
                    openIndex === index ? "rotate-90" : ""
                  }`}
                >
                  <ChevronRight
                    size={16}
                    strokeWidth={3}
                    className="text-black"
                  />
                </span>
                <span className="text-[16px] font-bold text-black">
                  {item.question}
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? "max-h-[500px]" : "max-h-0"
                }`}
              >
                <div className="border-t border-[#e1e8ed] px-5 py-5 text-[16px] leading-[1.6] text-[#555555]">
                  {item.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .faq-item summary::-webkit-details-marker {
          display: none;
        }
        .faq-item summary {
          list-style: none;
        }
      `}</style>
    </section>
  );
};

export default FAQSection;