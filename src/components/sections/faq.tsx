"use client";

import React from 'react';

const faqData = [
  {
    question: "Why do I need tailored job applications? Isn't one general resume enough?",
    answer: "Tailored job applications are crucial because generic resumes often get lost among hundreds of applicants. Each job has unique requirements, and customizing your resume helps you beat Applicant Tracking Systems (ATS), demonstrate genuine interest, and highlight your most relevant qualifications. FirstResume makes this tailoring process effortless and instant."
  },
  {
    question: "Is it cheating? Will my employer know?",
    answer: "No, using FirstResume is not cheating. We don't add false information — all content remains factual and based on what you provide. We simply help you present your real skills and experiences in the best possible light for each application, much like a professional resume writer would. This is a common and accepted practice in job searching."
  },
  {
    question: "Can I use FirstResume for different industries or job types?",
    answer: "Yes, our AI is designed to optimize your resume for various industries and job types. Whether you're applying for tech, finance, healthcare, marketing, or any other field, our AI adapts to the specific requirements of each job description you input."
  },
  {
    question: "How does FirstResumeAI ensure my resume is ATS-friendly?",
    answer: "Our AI optimizes your resume by using industry-standard formatting, appropriate keywords from the job description, and a clean, easy-to-read layout that ATS systems can easily parse. We ensure proper section headings, consistent formatting, and keyword optimization to maximize your chances of passing automated screenings."
  },
  {
    question: "Is my data secure?",
    answer: "Yes, we use bank-level encryption to protect your personal information. Your data is stored securely and we do not share it with third parties. You can delete your account and all associated data at any time."
  },
  {
    question: "Can I edit the AI-generated documents?",
    answer: "Absolutely! All AI-generated resumes, cover letters, and other documents are fully editable. You can fine-tune the content, adjust wording, and make any changes you want before downloading or submitting."
  },
  {
    question: "Can I import my LinkedIn profile?",
    answer: "Yes, you can import your existing resume or LinkedIn profile to quickly populate your FirstResume profile. This saves you time and ensures all your experience is captured accurately."
  },
  {
    question: "Can I save multiple versions of my resume?",
    answer: "Yes, FirstResume automatically saves each tailored version of your resume. You can access, compare, and manage all your resume versions from your dashboard, making it easy to track which version you sent to which employer."
  },
  {
    question: "What is the 7-second rule for resumes?",
    answer: "The 7-second rule refers to the average time a recruiter spends on an initial resume scan. This means your resume needs to make a strong impression almost instantly. FirstResume ensures your most relevant qualifications are prominently displayed so recruiters can quickly see your value."
  },
  {
    question: "How do I write a good resume?",
    answer: "A good resume should be tailored to the job, highlight relevant achievements with quantifiable results, use action verbs, be ATS-friendly, and be concise (1-2 pages). FirstResume handles all of this automatically by analyzing the job description and restructuring your experience accordingly."
  },
  {
    question: "What is the CV meaning?",
    answer: "A CV (Curriculum Vitae) is a detailed document showcasing your education, experience, and achievements. While CVs and resumes are sometimes used interchangeably, a CV is typically longer and more detailed, commonly used for academic, research, or international positions."
  },
  {
    question: "How to write a resume as a fresher?",
    answer: "As a fresher, focus on your education, internships, projects, volunteering, and key skills. Highlight achievements, leadership roles, and any relevant coursework. FirstResume is especially helpful for freshers as it maximizes the impact of limited experience by presenting it in the most compelling way."
  },
  {
    question: "How to make a CV on mobile?",
    answer: "You can use FirstResume directly from your mobile browser. Simply create your profile, paste a job description, and our AI generates a professional, tailored CV in seconds. Download it as a PDF ready to submit."
  },
  {
    question: "What is the best resume template?",
    answer: "The best resume template depends on your industry and experience level. Clean, professional templates with clear section headings work best for ATS systems. FirstResume provides professionally designed templates that are both visually appealing and ATS-optimized."
  },
  {
    question: "How should a student write a resume?",
    answer: "Students should emphasize education, relevant coursework, internships, projects, extracurricular activities, and transferable skills. Lead with your strongest relevant experiences and use action verbs to describe achievements. FirstResume helps students craft compelling resumes even with limited work experience."
  },
  {
    question: "What are the 7 steps of writing a resume?",
    answer: "The 7 steps are: 1) Choose the right format, 2) Add your contact information, 3) Write a compelling summary, 4) List relevant experience with achievements, 5) Include your education, 6) Add relevant skills, and 7) Proofread and tailor for each application. FirstResume automates steps 1-7 in one click."
  },
  {
    question: "What are the top resume tips?",
    answer: "Key resume tips include: tailor your resume for each job, use quantifiable achievements, include relevant keywords, keep it concise, use a clean format, proofread carefully, and focus on impact rather than duties. FirstResume incorporates all these best practices automatically."
  },
  {
    question: "What is the 30-second rule for resumes?",
    answer: "The 30-second rule states that a hiring manager typically spends about 30 seconds reading a resume before deciding to shortlist or reject a candidate. Your resume must clearly communicate your value proposition within this brief window through strong formatting, relevant keywords, and impactful achievements."
  },
  {
    question: "What are the 3 C's of a resume?",
    answer: "The 3 C's are: Clear (easy to read and understand), Concise (no unnecessary information), and Compelling (highlights achievements and value). FirstResume ensures all three by using AI to structure your experience in the most effective way for each specific job."
  },
  {
    question: "What is ATS and why does it matter?",
    answer: "ATS (Applicant Tracking System) is software used by employers to filter and rank job applications. Over 90% of large companies use ATS. If your resume isn't optimized for ATS, it may never reach a human reviewer. FirstResume ensures your resume is ATS-friendly with proper formatting and keywords."
  },
  {
    question: "What format should my first resume be in?",
    answer: "For your first resume, a reverse-chronological format usually works best. Lead with education, followed by any internships, projects, or relevant experience. Use a clean, single-column layout that's easy for both humans and ATS to read. FirstResume provides optimized templates for first-time job seekers."
  },
  {
    question: "How much does FirstResume cost?",
    answer: "FirstResume offers a free tier so you can experience the platform. We also offer affordable premium plans with unlimited resume generations, cover letters, interview prep, and more. Visit our pricing page for current plans and features."
  }
];

const FAQAccordionItem = ({ question, answer }: { question: string; answer: React.ReactNode }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="mb-3 rounded-[12px] bg-[#f9f9f7] overflow-hidden transition-all duration-200">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left p-6 flex justify-between items-center focus:outline-none"
      >
        <span className="text-[17px] font-bold text-[#1a1a1a] pr-4">{question}</span>
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`transition-transform duration-200 flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      <div
        className={`px-6 transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-[1500px] pb-6 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="text-[15px] leading-[1.7] text-[#666666]">{answer}</div>
      </div>
    </div>
  );
};

const FAQ = () => {
  return (
    <section className="py-[100px] bg-white">
      <div className="container max-w-[1200px] px-6 mx-auto">
        <div className="text-center mb-[60px]">
          <h2 className="text-[42px] font-extrabold text-[#1a1a1a] mb-4 leading-[1.2]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="max-w-[900px] mx-auto">
          {faqData.map((item, index) => (
            <FAQAccordionItem key={index} question={item.question} answer={item.answer} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
