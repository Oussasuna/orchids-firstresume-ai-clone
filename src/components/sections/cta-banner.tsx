import React from 'react';

/**
 * CtaBanner component
 * 
 * This component clones the conversion section with a light gray-blue background,
 * a large centered heading with a decorative underline effect, and a black CTA button.
 * 
 * Design Details:
 * - Background: #E9EFF4 (Secondary Background)
 * - Heading: 42px bold centered text
 * - Subline effect: Hand-drawn style underline on "You"
 * - Button: Black background, white text, 4px border radius.
 */

const CtaBanner = () => {
  return (
    <section className="bg-[#E9EFF4] py-[60px] md:py-[100px]">
      <div className="container mx-auto px-6 max-w-[1200px]">
        <div className="flex flex-col items-center justify-center text-center">
          <h2 className="text-[32px] md:text-[42px] font-bold text-[#000000] leading-[1.2] max-w-[800px] mx-auto">
            Loopcv Helps{' '}
            <span className="relative inline-block px-1">
              You
              <svg
                className="absolute -bottom-1 left-0 w-full h-auto pointer-events-none"
                viewBox="0 0 100 10"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M1 8c15-2 30-4 45-4s30 2 50 4"
                  stroke="#000000"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </span>{' '}
            find a job faster
          </h2>
          
          <div className="mt-8 md:mt-10 flex justify-center">
            <a
              href="https://app.loopcv.pro/signup"
              className="inline-flex items-center justify-center px-6 md:px-8 py-3 bg-[#000000] text-white text-[14px] md:text-[15px] font-semibold rounded-[4px] border border-black shadow-sm transition-all duration-300 hover:opacity-90 active:scale-[0.98]"
            >
              Join the Loopcv community
              <svg
                className="ml-2 w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaBanner;