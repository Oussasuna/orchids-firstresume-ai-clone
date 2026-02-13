import React from 'react';

const CtaContact: React.FC = () => {
  return (
    <section className="bg-white">
      <div className="container mx-auto">
        {/*
          Based on the HTML structure and high-level design:
          This is a narrow call-to-action banner (section-companies has-style1)
          within a container, with centered H3 text.
        */}
        <div className="py-[30px] sm:py-[40px] px-[15px] border-b border-t border-[#e8ebf0]">
          <div className="max-w-[1140px] mx-auto">
            <div className="flex flex-wrap -mx-[15px] justify-center text-center">
              <div className="w-full px-[15px]">
                <h3 className="text-[#000000] font-semibold text-[1.25rem] leading-[1.6]">
                  Not sure how to use our AI answering automation?{' '}
                  <a 
                    href="/contact" 
                    className="text-[#000000] hover:opacity-75 transition-opacity"
                  >
                    Contact our team
                  </a>{' '}
                  to learn more.
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        /* 
           The styling follows the provided computed_styles and globals.css:
           - Background: white
           - Text color: primary (#000000)
           - Font: Inter (from globals)
           - Border: e8ebf0 (from globals)
           - Padding: is-sm typically maps to smaller vertical spacing in this layout
        */
        .container {
          width: 100%;
          max-width: 1140px;
          margin-left: auto;
          margin-right: auto;
          padding-left: 15px;
          padding-right: 15px;
        }

        h3 {
          font-family: var(--font-sans);
          font-size: 1.25rem;
          font-weight: 600;
          line-height: 1.6;
        }

        @media (max-width: 768px) {
          h3 {
            font-size: 1.125rem;
          }
        }
      `}</style>
    </section>
  );
};

export default CtaContact;