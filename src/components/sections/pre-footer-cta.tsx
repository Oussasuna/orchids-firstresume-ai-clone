import React from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * PreFooterCTA Component
 * 
 * Clones the footer CTA section of Loopcv.
 * Features a light gray background, a large centered heading with a custom 
 * "hand-drawn" red underline on 'You', and a primary action button.
 */
export default function PreFooterCTA() {
  return (
    <div className="bg-[#e8ebf0] py-[80px] sm:py-[100px] relative overflow-hidden">
      {/* Scroll to top button - visually matching the screenshot positioning */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="w-[45px] h-[45px] bg-[#97a3b3] rounded-full flex items-center justify-center text-white hover:bg-[#7a8a9e] transition-colors cursor-pointer"
          aria-label="Go to top"
        >
          <svg 
            width="20" 
            height="20" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2.5" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <path d="m18 15-6-6-6 6"/>
          </svg>
        </button>
      </div>

      <div className="container mx-auto px-[15px]">
        <div className="text-center max-w-[1140px] mx-auto">
          <h2 className="text-[32px] md:text-[36px] font-bold text-[#000000] leading-[1.2] tracking-[-0.01em] mb-0 ml-auto mr-auto max-w-[600px]">
            Loopcv Helps 
            <span className="relative inline-block mx-2">
              You
              {/* Hand-drawn red underline effect via absolute positioning and custom SVG data URI */}
              <span 
                className="absolute left-0 right-0 h-[8px] -bottom-[4px]" 
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='8' viewBox='0 0 100 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M2 6C20 2 80 2 98 6' stroke='%23ff4d4d' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E")`,
                  backgroundSize: '100% 100%',
                  backgroundRepeat: 'no-repeat'
                }}
              />
            </span>
            Find A Job Faster
          </h2>

          <div className="flex justify-center mt-8 sm:mt-10">
            <a 
              href="https://app.loopcv.pro/signup" 
              className="inline-flex items-center justify-center bg-[#000000] text-white px-[24px] py-[12px] rounded-[4px] font-semibold text-[15px] transition-opacity hover:opacity-85"
            >
              Join the Loopcv community
              <span className="ml-2">
                <ArrowRight size={18} />
              </span>
            </a>
          </div>
          
          {/* Spacing element as per HTML structure */}
          <br />
        </div>
      </div>

      <style jsx global>{`
        @media (max-width: 640px) {
          .container {
            padding-left: 20px;
            padding-right: 20px;
          }
        }
      `}</style>
    </div>
  );
}