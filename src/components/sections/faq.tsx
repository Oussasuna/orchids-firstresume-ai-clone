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
    answer: "Yes, our AI is designed to optimize your resume for various industries and job types. It adapts to the specific requirements of each job description you input, whether you're applying for tech, finance, healthcare, marketing, or any other field."
  },
  {
    question: "How does FirstResumeAI ensure my resume is ATS-friendly?",
    answer: "Our AI optimizes your resume by using industry-standard formatting, appropriate keywords from the job description, and a clean, easy-to-read layout that ATS systems can easily parse. We ensure proper heading structures, avoid complex formatting that ATS can't read, and strategically place relevant keywords throughout your resume."
  },
  {
    question: "Is my data secure?",
    answer: "Yes, we use bank-level encryption to protect your personal information and do not share it with third parties. Your data is stored securely and you can delete your account and all associated data at any time."
  },
  {
    question: "Can I import my existing LinkedIn profile instead of uploading a resume?",
    answer: "LinkedIn profile import is coming soon! This feature will allow you to easily bring your professional information into FirstResumeAI. For now, you can manually input your information or upload a resume."
  },
  {
    question: "Can I save different versions of my resume for future use?",
    answer: "Yes, FirstResumeAI allows you to save multiple versions of your tailored resumes. This feature enables you to quickly access and update previously created resumes for similar job applications in the future."
  },
  {
    question: "Can I edit the AI-generated documents?",
    answer: "Absolutely! You have full control to review and edit all generated content before using it. Our AI provides a strong starting point, but you can customize every detail to ensure it perfectly represents your experience and voice."
  },
  {
    question: "How can I write my own resume?",
    answer: "To write your own resume, start by choosing a clean, professional format. Include your contact information, a professional summary, work experience (with quantifiable achievements), education, and relevant skills. With FirstResume, you can upload your existing resume and our AI will help optimize it for each specific job application, saving you hours of manual tailoring."
  },
  {
    question: "What is the CV meaning?",
    answer: "CV stands for Curriculum Vitae, which is Latin for 'course of life.' A CV is a comprehensive document that outlines your academic and professional history. While often used interchangeably with 'resume' in some countries, a CV is typically more detailed and commonly used in academic, research, and international job applications. A resume is usually a concise 1-2 page summary tailored for a specific job."
  },
  {
    question: "How to write a resume as a fresher?",
    answer: "As a fresher, focus on your education, relevant coursework, internships, projects, volunteer work, and transferable skills. Lead with a strong objective statement that shows your enthusiasm and career goals. Highlight any certifications, workshops, or extracurricular activities that demonstrate relevant skills. FirstResume can help you craft a compelling resume even without extensive work experience by identifying and emphasizing your strongest selling points."
  },
  {
    question: "How to make a CV in mobile?",
    answer: "You can create a CV on mobile using FirstResume's web platform, which is fully optimized for mobile devices. Simply visit our website, upload your information or an existing resume, and our AI will help you create a professional CV. You can also use mobile-friendly document editors like Google Docs or dedicated resume apps, but FirstResume offers the added advantage of AI-powered optimization for each job."
  },
  {
    question: "How to choose the best resume template?",
    answer: "Choose a resume template based on your industry and experience level. For corporate roles, use clean, traditional layouts. For creative fields, you can be more visually expressive. Key factors: readability, ATS compatibility, appropriate white space, and professional fonts. FirstResume provides optimized templates that are both visually appealing and ATS-friendly, taking the guesswork out of template selection."
  },
  {
    question: "How to write a resume as a student?",
    answer: "As a student, emphasize your education, relevant coursework, academic achievements, internships, part-time jobs, volunteer work, and extracurricular activities. Include a skills section highlighting both technical and soft skills relevant to your target role. Use action verbs and quantify achievements where possible. FirstResume helps students create professional resumes by intelligently highlighting their most relevant qualifications for each job application."
  },
  {
    question: "What is a student resume?",
    answer: "A student resume is a document that highlights your academic achievements, skills, and experiences when you have limited professional work history. It typically includes education details, relevant coursework, internships, projects, extracurricular activities, volunteer work, and skills. The goal is to demonstrate your potential and transferable skills to prospective employers."
  },
  {
    question: "How to write a good resume?",
    answer: "A good resume should be concise (1-2 pages), well-organized, and tailored to the specific job. Use clear headings, bullet points, action verbs, and quantifiable achievements. Include relevant keywords from the job description for ATS optimization. Proofread carefully and ensure consistent formatting. With FirstResume, our AI handles the tailoring and optimization automatically, ensuring your resume is always job-specific and professionally crafted."
  },
  {
    question: "What are the tips for resumes?",
    answer: "Key resume tips: 1) Tailor your resume for each job application, 2) Use action verbs to describe achievements, 3) Quantify results where possible, 4) Keep it concise and relevant, 5) Use a clean, professional format, 6) Include relevant keywords for ATS, 7) Proofread carefully, 8) Include a professional summary, 9) List skills relevant to the role, 10) Use reverse chronological order for experience. FirstResume automates many of these best practices with AI."
  },
  {
    question: "What are the 7 basic steps to writing a resume?",
    answer: "The 7 basic steps are: 1) Choose the right format (chronological, functional, or combination), 2) Add your contact information, 3) Write a compelling professional summary or objective, 4) List your work experience with achievements, 5) Include your education, 6) Add relevant skills, 7) Customize for each job application. FirstResume streamlines this entire process — just upload your profile once and our AI creates tailored resumes for every job in one click."
  },
  {
    question: "How can I create my own resume?",
    answer: "You can create your resume by starting with a template, adding your details, skills, and education, then tailoring it for each job. Use FirstResume to automate this process — simply upload your existing resume or create a profile, paste a job description, and our AI generates a perfectly tailored resume in seconds. You can then edit and customize the output to your liking."
  },
  {
    question: "What are the three basics of resume writing?",
    answer: "The three basics of resume writing are: 1) Content — include relevant experience, skills, education, and achievements that match the job requirements. 2) Format — use a clean, professional layout with consistent fonts, proper spacing, and clear sections that are easy to scan. 3) Tailoring — customize your resume for each specific job application to highlight the most relevant qualifications. FirstResume handles all three automatically with AI."
  },
  {
    question: "How do you write a first resume?",
    answer: "Writing your first resume starts with gathering all your relevant information: education, any work experience (including part-time jobs, internships, or volunteer work), skills, projects, and achievements. Choose a clean template, write a brief objective statement, and focus on transferable skills and potential rather than extensive experience. FirstResume is specifically designed to help first-time job seekers create professional, impactful resumes even without extensive work history."
  },
  {
    question: "Fresher resume?",
    answer: "A fresher resume is designed for recent graduates or those entering the workforce for the first time. It emphasizes education, academic projects, internships, certifications, technical skills, and extracurricular activities. The key is to showcase your potential, learning ability, and relevant skills even without extensive professional experience. FirstResume's AI is especially helpful for freshers, as it identifies and highlights your strongest qualifications for each specific role."
  },
  {
    question: "First resume format?",
    answer: "For your first resume, use a clean, simple format with clear sections: Contact Information at the top, followed by an Objective Statement, Education (your strongest section as a first-timer), Skills (technical and soft skills), Projects or Coursework, and any Experience (internships, part-time jobs, volunteer work). Use a professional font, consistent formatting, and keep it to one page. FirstResume provides optimized templates perfect for first-time resume writers."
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
                  openIndex === index ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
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
