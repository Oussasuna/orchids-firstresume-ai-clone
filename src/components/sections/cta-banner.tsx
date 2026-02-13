import React from 'react';

const CtaBanner = () => {
  return (
    <section 
      className="section is-sm section-counter" 
      style={{
        backgroundColor: '#000000',
        paddingTop: '100px',
        paddingBottom: '100px',
        color: '#ffffff',
        textAlign: 'center'
      }}
    >
      <div className="container">
        <div className="section-head" style={{ maxWidth: '800px', margin: '0 auto' }}>
          {/* Main Title */}
          <h2 
            className="section-title is-center text-white" 
            style={{
              fontSize: '36px',
              fontWeight: 700,
              lineHeight: 1.3,
              marginBottom: '24px',
              color: '#ffffff',
              fontFamily: 'Inter, sans-serif'
            }}
          >
            Still not convinced? Start with free account!
          </h2>

          {/* Subtext Description */}
          <p 
            className="section-desc is-center text-white" 
            style={{
              fontSize: '18px',
              fontWeight: 400,
              lineHeight: 1.6,
              color: 'rgba(255, 255, 255, 0.9)',
              marginBottom: '32px',
              fontFamily: 'Inter, sans-serif'
            }}
          >
            Loopcv users get in average 50% more interviews and they spend 10 hours less per week. 
            <br className="hidden md:block" />
            Start automating your job search today.
          </p>

          {/* CTA Button Wrapper */}
          <div 
            className="flex center" 
            style={{
              display: 'flex',
              justifyContent: 'center',
              marginBottom: '16px'
            }}
          >
            <a 
              href="https://app.loopcv.pro/signup" 
              className="btn btn-lg btn-secondary" 
              style={{
                backgroundColor: '#cbd5e0', // secondary light grey for high contrast on black
                color: '#000000',
                padding: '12px 32px',
                borderRadius: '4px',
                fontWeight: 600,
                fontSize: '18px',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s ease',
                cursor: 'pointer',
                border: 'none'
              }}
            >
              Start Free Trial
            </a>
          </div>

          {/* Disclaimer text */}
          <p 
            className="section-desc is-center text-white" 
            style={{
              fontSize: '14px',
              fontWeight: 400,
              color: 'rgba(255, 255, 255, 0.7)',
              marginTop: '8px',
              fontFamily: 'Inter, sans-serif'
            }}
          >
            No credit card required
          </p>
        </div>
      </div>
    </section>
  );
};

export default CtaBanner;