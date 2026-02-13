import React from 'react';

const HowItWorks = () => {
  const steps = [
    {
      id: 1,
      content: 'Log in to your Loopcv account to access your dashboard',
    },
    {
      id: 2,
      content: 'Find the job match that interests you',
    },
    {
      id: 3,
      content: 'Start your AI Mock Interview and practice for success',
    },
  ];

  return (
    <section className="section section-padding bg-secondary flex flex-col items-center">
      <div className="container">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-[36px] font-bold leading-[1.3] text-black mb-4">
            How It Works
          </h2>
          <p className="text-[18px] text-[#555555] max-w-[65ch] mx-auto leading-[1.6]">
            Follow these simple steps to start your AI Mock Interview and get instant feedback tailored to your job matches.
          </p>
        </div>

        {/* Process Steps Layout */}
        <div className="relative mb-16">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-[20px] left-[15%] right-[15%] h-[1px] bg-[#e1e8ed] z-0" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative z-10">
            {steps.map((step) => (
              <div key={step.id} className="flex flex-col items-center text-center">
                {/* Numbered Circle */}
                <div className="w-[40px] height-[40px] min-h-[40px] bg-[#4a90e2] text-white rounded-full flex items-center justify-center font-bold text-[16px] mb-6 shadow-sm">
                  {step.id}
                </div>
                
                {/* Step Description */}
                <div className="text-[15px] font-medium leading-[1.6] text-black px-4 max-w-[280px]">
                  {step.content}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <div className="flex justify-center mt-4">
          <a
            href="https://app.loopcv.pro/signup?lp_source=ai-mock-interview-landing-page"
            className="btn-primary inline-flex items-center justify-center bg-black text-white px-[30px] py-[12px] rounded-[8px] font-semibold text-[16px] transition-opacity duration-200 hover:opacity-85 no-underline"
          >
            Start today
          </a>
        </div>
      </div>

      <style jsx>{`
        .bg-secondary {
          background-color: #f4f7fa;
        }
        .section-padding {
          padding-top: 100px;
          padding-bottom: 100px;
        }
        /* Using standard tailwind for the rest to ensure compatibility with Next.js 15 */
      `}</style>
    </section>
  );
};

export default HowItWorks;