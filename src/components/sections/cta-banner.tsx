import React from 'react';
import { ArrowUp } from 'lucide-react';

const CtaBanner = () => {
  return (
    <section className="bg-[#f4f7fa] py-[100px] relative overflow-hidden">
      {/* Scroll to Top Button - Positioned at the top center of this section as per visual */}
      <div className="absolute top-[-25px] left-1/2 -translate-x-1/2 z-10">
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="w-[50px] height-[50px] bg-[#a2abb5] hover:bg-[#8e99a5] text-white rounded-full flex items-center justify-center p-3 transition-colors shadow-sm"
          aria-label="Go to top"
        >
          <ArrowUp size={24} />
        </button>
      </div>

      <div className="container mx-auto px-6">
        <div className="max-w-[800px] mx-auto text-center">
          <h2 className="text-[36px] md:text-[42px] lg:text-[48px] font-extrabold text-[#000000] leading-[1.2] mb-10 tracking-tight">
            Loopcv Helps{' '}
            <span className="relative inline-block px-1">
              You
              <svg 
                className="absolute left-0 bottom-[-10px] w-full h-[12px]" 
                viewBox="0 0 100 12" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
              >
                <path 
                  d="M2 8.5C25 3.5 75 3.5 98 8.5" 
                  stroke="#FF4D4D" 
                  strokeWidth="4" 
                  strokeLinecap="round"
                />
              </svg>
            </span>
            {' '}find a job faster
          </h2>
          
          <div className="flex justify-center items-center mt-8">
            <a 
              href="https://app.loopcv.pro/signup" 
              className="inline-flex items-center justify-center bg-[#000000] text-white text-[16px] font-semibold py-[12px] px-[30px] rounded-[8px] hover:opacity-85 transition-opacity"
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
                  strokeWidth="2" 
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                ></path>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaBanner;