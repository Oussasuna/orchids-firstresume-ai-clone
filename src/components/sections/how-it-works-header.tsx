import React from 'react';

const HowItWorksHeader = () => {
  return (
    <section className="bg-background">
      {/* 
        The header section "Découvrez comment fonctionne notre bot Auto Apply" 
        serves as the centered transiton to the walkthrough.
        According to the high-level design: 
        - Section Padding: 100px 0 (class section-padding)
        - H2 Font Size: 36px - 42px
        - H2 Weight: 700 (Bold)
        - Text Color: Black (#000000)
      */}
      <div className="container py-[100px]">
        <div className="flex flex-col items-center justify-center text-center">
          <h2 
            className="text-[36px] md:text-[42px] font-bold leading-[1.2] text-primary tracking-[-0.02em] max-w-[800px] mx-auto m-0"
            style={{ 
              fontFamily: 'var(--font-display)',
              color: 'var(--color-text-primary)' 
            }}
          >
            Découvrez comment fonctionne notre bot Auto Apply
          </h2>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksHeader;