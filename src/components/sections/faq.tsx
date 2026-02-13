"use client";

import React, { useState } from 'react';

const faqItems = [
  {
    question: "Why do I need tailored job applications? Isn't one general resume enough?",
    answer: `Tailored job applications are crucial in today's competitive job market for several reasons:

1. Stand out from the crowd: Generic resumes often get lost in the sea of applications. A tailored resume highlights your most relevant skills and experiences for each specific job.
2. Beat Applicant Tracking Systems (ATS): Many companies use ATS to screen resumes. Tailored applications that include job-specific keywords are more likely to pass these initial screenings.
3. Show genuine interest: Customizing your application demonstrates that you've taken the time to understand the role and company, showing your enthusiasm and dedication.
4. Address specific requirements: Each job has unique requirements. Tailoring allows you to directly address how you meet these specific needs.
5. Improve relevance: By emphasizing your most pertinent qualifications for each role, you make it easier for hiring managers to see why you're a great fit.
6. Increase interview chances: Tailored applications that closely match job descriptions are more likely to impress recruiters and lead to interview invitations.

FirstResumeAI makes this crucial tailoring process quick and effortless, giving you a competitive edge in your job search without the time-consuming work of manual customization.`
  },
  {
    question: "Is it cheating? Will my employer know?",
    answer: `No, using FirstResume is not cheating at all. It's a tool to help you present your true skills and experiences in the best possible light. Here's why:

1. We don't add false information: All content on your resume remains factual and based on the information you provide. We simply help you articulate your experiences more effectively.
2. It's about presentation, not fabrication: Our AI helps you highlight your relevant skills and achievements for each specific job application, much like a professional resume writer would do.
3. Tailored, not altered: We tailor your existing information to each job application, emphasizing the most relevant aspects of your background.
4. Industry-standard practice: Using tools or services to improve your resume is a common and accepted practice, similar to hiring a professional resume writer or career coach.
5. Employer perspective: Employers expect well-crafted, tailored resumes. They're interested in finding the best match for their position, and a well-presented resume helps them do that.
6. Cost-effective personalization: Unlike one-off professional editing services, we provide ongoing, job-specific tailoring at a fraction of the cost.

Remember, FirstResume is about empowering you to showcase your true potential effectively. It's a modern solution to the age-old challenge of presenting yourself confidently in a competitive job market.`
  },
  {
    question: "Can I use FirstResume for different industries or job types?",
    answer: "Yes, our AI is designed to optimize your resume for various industries and job types. It adapts to the specific requirements of each job description you input."
  },
  {
    question: "How does FirstResumeAI ensure my resume is ATS-friendly?",
    answer: "Our AI optimizes your resume by using industry-standard formatting, appropriate keywords from the job description, and a clean, easy-to-read layout that ATS systems can easily parse."
  },
  {
    question: "Is my data secure?",
    answer: "Yes, we use bank-level encryption to protect your personal information and do not share it with third parties."
  },
  {
    question: "Can I edit the AI-generated documents?",
    answer: "Absolutely! You have full control to review and edit all generated content before using it."
  },
  {
    question: "Can I import my existing LinkedIn profile instead of uploading a resume?",
    answer: "LinkedIn profile import is coming soon! This feature will allow you to easily bring your professional information into FirstResumeAI. For now, you can manually input your information or upload a resume."
  },
  {
    question: "Can I save different versions of my resume for future use?",
    answer: "Yes, FirstResumeAI allows you to save multiple versions of your tailored resumes. This feature enables you to quickly access and update previously created resumes for similar job applications in the future."
  },
];

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-[#f8f7f5] py-[80px] md:py-[120px]">
      <div className="container mx-auto max-w-[1200px] px-6">
        <h2 className="text-[32px] md:text-[42px] font-bold text-black mb-12 text-center">
          Frequently Asked Questions
        </h2>

        <div className="flex flex-col gap-4">
          {faqItems.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-[20px] border border-[#e5e7eb] overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between p-6 md:p-8 text-left cursor-pointer"
              >
                <h3 className="text-[17px] md:text-[19px] font-bold text-black pr-8 leading-[1.4]">
                  {item.question}
                </h3>
                <div className={`flex-shrink-0 w-8 h-8 rounded-full bg-black flex items-center justify-center transition-transform duration-300 ${openIndex === index ? 'rotate-45' : ''}`}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M7 1V13M1 7H13" stroke="white" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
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
  );
};

export default FAQSection;
