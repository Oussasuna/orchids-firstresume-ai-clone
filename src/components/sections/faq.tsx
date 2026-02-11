import React from 'react';

/**
 * FAQ Component
 * 
 * Clones the Frequently Asked Questions section with pixel-perfect accuracy
 * based on the provided HTML structure, computed styles, and design system.
 * 
 * Theme: Light
 * Layout: Multi-card structure with specific text hierarchy
 */

const FAQSection: React.FC = () => {
  return (
    <section className="bg-white py-[80px] md:py-[120px]">
      <div className="container mx-auto max-w-[1200px] px-6">
        <h2 className="text-[32px] md:text-[42px] font-bold text-black mb-12 text-center md:text-left">
          Frequently Asked Questions
        </h2>

        <div className="flex flex-col gap-6">
          {/* FAQ Card 1: Why tailored job applications */}
          <div className="bg-[#f8f7f5] rounded-[1.5rem] p-8 md:p-10 border border-[#e5e7eb] shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
            <h3 className="text-[18px] md:text-[20px] font-bold text-black mb-6">
              Why do I need tailored job applications? Isn't one general resume enough?
            </h3>
            <div className="text-[15px] md:text-[16px] leading-[1.6] text-[#666666] space-y-4">
              <p>Tailored job applications are crucial in today's competitive job market for several reasons:</p>
              <ol className="space-y-3 list-none">
                <li>1. Stand out from the crowd: Generic resumes often get lost in the sea of applications.</li>
                <li>2. A tailored resume highlights your most relevant skills and experiences for each specific job.</li>
                <li>3. Beat Applicant Tracking Systems (ATS): Many companies use ATS to screen resumes. Tailored applications that include job-specific keywords are more likely to pass these initial screenings.</li>
                <li>4. Show genuine interest: Customizing your application demonstrates that you've taken the time to understand the role and company, showing your enthusiasm and dedication.</li>
                <li>5. Address specific requirements: Each job has unique requirements. Tailoring allows you to directly address how you meet these specific needs.</li>
                <li>6. Improve relevance: By emphasizing your most pertinent qualifications for each role, you make it easier for hiring managers to see why you're a great fit.</li>
                <li>7. Increase interview chances: Tailored applications that closely match job descriptions are more likely to impress recruiters and lead to interview invitations.</li>
              </ol>
              <p className="pt-2">
                FirstResumeAI makes this crucial tailoring process quick and effortless, giving you a competitive edge in your job search without the time-consuming work of manual customization.
              </p>
            </div>
          </div>

          {/* FAQ Card 2: Cheating concerns */}
          <div className="bg-[#f8f7f5] rounded-[1.5rem] p-8 md:p-10 border border-[#e5e7eb] shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
            <h3 className="text-[18px] md:text-[20px] font-bold text-black mb-6">
              Is it cheating? Will my employer know?
            </h3>
            <div className="text-[15px] md:text-[16px] leading-[1.6] text-[#666666] space-y-4">
              <p>No, using FirstResume is not cheating at all. It's a tool to help you present your true skills and experiences in the best possible light. Here's why:</p>
              <ol className="space-y-3 list-none">
                <li>1. We don't add false information: All content on your resume remains factual and based on the information you provide. We simply help you articulate your experiences more effectively.</li>
                <li>2. It's about presentation, not fabrication: Our AI helps you highlight your relevant skills and achievements for each specific job application, much like a professional resume writer would do.</li>
                <li>3. Tailored, not altered: We tailor your existing information to each job application, emphasizing the most relevant aspects of your background.</li>
                <li>4. Industry-standard practice: Using tools or services to improve your resume is a common and accepted practice, similar to hiring a professional resume writer or career coach.</li>
                <li>5. Employer perspective: Employers expect well-crafted, tailored resumes. They're interested in finding the best match for their position, and a well-presented resume helps them do that.</li>
                <li>6. Cost-effective personalization: Unlike one-off professional editing services, we provide ongoing, job-specific tailoring at a fraction of the cost.</li>
              </ol>
              <p className="pt-2 font-medium italic">
                Remember, FirstResume is about empowering you to showcase your true potential effectively. It's a modern solution to the age-old challenge of presenting yourself confidently in a competitive job market.
              </p>
            </div>
          </div>

          {/* Small FAQ Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#f8f7f5] rounded-[1.5rem] p-8 border border-[#e5e7eb] shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
              <h3 className="text-[18px] font-bold text-black mb-4">Can I edit the AI-generated documents?</h3>
              <p className="text-[15px] leading-[1.6] text-[#666666]">
                Absolutely! You have full control to review and edit all generated content before using it.
              </p>
            </div>
            
            <div className="bg-[#f8f7f5] rounded-[1.5rem] p-8 border border-[#e5e7eb] shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
              <h3 className="text-[18px] font-bold text-black mb-4">Does it work for different industries?</h3>
              <p className="text-[15px] leading-[1.6] text-[#666666]">
                Yes, our AI is designed to optimize your resume for various industries and job types. It adapts to the specific requirements of each job description you input.
              </p>
            </div>
          </div>

          {/* Large Card 3: LinkedIn and Multiple Versions */}
          <div className="grid grid-cols-1 gap-6">
            <div className="bg-[#f8f7f5] rounded-[1.5rem] p-8 border border-[#e5e7eb] shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
              <h3 className="text-[18px] font-bold text-black mb-4">Can I import my existing LinkedIn profile instead of uploading a resume?</h3>
              <p className="text-[15px] leading-[1.6] text-[#666666]">
                LinkedIn profile import is coming soon! This feature will allow you to easily bring your professional information into FirstResumeAI. For now, you can manually input your information or upload a resume.
              </p>
            </div>

            <div className="bg-[#f8f7f5] rounded-[1.5rem] p-8 border border-[#e5e7eb] shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
              <h3 className="text-[18px] font-bold text-black mb-4">Can I save different versions of my resume for future use?</h3>
              <p className="text-[15px] leading-[1.6] text-[#666666]">
                Yes, FirstResumeAI allows you to save multiple versions of your tailored resumes. This feature enables you to quickly access and update previously created resumes for similar job applications in the future.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;