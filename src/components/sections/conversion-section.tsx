import React from 'react';

/**
 * ConversionSection Component
 * A high-contrast dark section with white text, statistics, and a CTA button.
 * Based on the "Still not convinced? Start with free account!" section.
 */
export default function ConversionSection() {
  return (
    <section 
      className="section section-counter bg-[#000000] py-[80px] md:py-[100px]"
      style={{
        backgroundColor: '#000000',
      }}
    >
      <div className="container px-[15px] mx-auto max-w-[1140px]">
        <div className="section-head text-center">
          {/* Main Heading */}
          <h2 
            className="section-title text-white mb-[24px]"
            style={{
              fontSize: 'clamp(1.75rem, 4vw, 2.25rem)',
              fontWeight: 700,
              lineHeight: 1.2,
              color: '#ffffff'
            }}
          >
            Still not convinced? Start with free account!
          </h2>

          {/* Statistics / Description */}
          <p 
            className="section-desc text-white mb-[40px] max-w-[800px] mx-auto"
            style={{
              fontSize: '18px',
              lineHeight: 1.6,
              color: '#ffffff',
              fontWeight: 400
            }}
          >
            Loopcv users get in average 50% more interviews and they spend 10 hours less per week. <br className="hidden md:block" />
            Start automating your job search today.
          </p>

          {/* CTA Button */}
          <div className="flex justify-center mb-[24px]">
            <a 
              href="https://app.loopcv.pro/signup" 
              className="btn btn-lg inline-flex items-center justify-center bg-[#e8ebf0] hover:bg-white text-[#000000]"
              style={{
                backgroundColor: '#e8ebf0',
                color: '#000000',
                padding: '16px 32px',
                borderRadius: '4px',
                fontWeight: 600,
                fontSize: '16px',
                transition: 'all 0.2s ease',
                minWidth: '200px'
              }}
            >
              Start Free Trial
            </a>
          </div>

          {/* Note about Credit Card */}
          <p 
            className="section-desc text-white"
            style={{
              fontSize: '14px',
              lineHeight: 1.1,
              color: '#ffffff',
              fontWeight: 400,
              opacity: 0.9
            }}
          >
            No credit card required
          </p>
        </div>
      </div>
    </section>
  );
}