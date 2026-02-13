import React from 'react';
import { MoveRight } from 'lucide-react';

const CTABanner = () => {
  return (
    <section className="relative overflow-hidden bg-[#F4F7F9] py-[80px] md:py-[100px] border-t border-[#DFE6ED]">
      <div className="container mx-auto px-[30px]">
        <div className="mx-auto max-w-[800px] text-center">
          {/* Main Heading */}
          <h2 className="text-[32px] md:text-[42px] font-extrabold leading-[1.1] tracking-tight text-[#000000] mb-8">
            Loopcv Helps{' '}
            <span className="relative inline-block px-1">
              You
              <span 
                className="absolute left-0 bottom-[-4px] md:bottom-[-6px] w-full h-[6px] md:h-[8px] bg-no-repeat bg-center bg-contain z-10"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='6' viewBox='0 0 100 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M2 4.5C20 1.5 60 1.5 98 4.5' stroke='%23FF3131' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E")`,
                }}
                aria-hidden="true"
              />
            </span>{' '}
            find a job faster
          </h2>

          {/* Call to Action Button */}
          <div className="flex justify-center mt-10">
            <a
              href="https://app.loopcv.pro/signup"
              className="inline-flex items-center justify-center bg-[#000000] text-[#FFFFFF] px-[24px] py-[14px] rounded-[5px] font-semibold text-[16px] transition-colors duration-300 hover:bg-[#1A1A1A] group"
            >
              Join the Loopcv community
              <MoveRight className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>

          {/* Subtext (if required by design context, though primarily hidden in focus) */}
          <p className="mt-8 text-[18px] text-[#4A4A4A] font-normal hidden italic">
            Automate your job search today. Never miss an opportunity.
          </p>
        </div>
      </div>
      
      {/* Decorative background element if needed to match high level design depth */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-[0.03] overflow-hidden" aria-hidden="true">
        {/* Mirroring the subtle grid or pattern vibes from the screenshots */}
      </div>
    </section>
  );
};

export default CTABanner;