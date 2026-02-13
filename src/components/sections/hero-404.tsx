import React from 'react';

/**
 * Hero404 Component
 * 
 * A pixel-perfect clone of the minimalist 404 error section.
 * Features:
 * - Solid black background
 * - Large white "404" heading (massive-heading style)
 * - Error message "Sorry! We couldn't find your page."
 * - "back to home" ghost button using the secondary button theme
 */
const Hero404: React.FC = () => {
  return (
    <section 
      className="section is-lg page-404 bg-[#000000] min-h-[70vh] flex items-center justify-center text-center"
      style={{
        paddingTop: '100px',
        paddingBottom: '100px',
      }}
    >
      <div className="container mx-auto px-[1.5rem] max-w-[1200px]">
        <div className="flex justify-center">
          <div className="w-full max-w-[500px]">
            {/* Subtitle Message */}
            <h4 
              className="title text-white mb-[20px]"
              style={{
                fontSize: '24px',
                fontWeight: 600,
                fontFamily: 'var(--font-sans)',
                lineHeight: '1.1'
              }}
            >
              Sorry! We couldn&apos;t find your page.
            </h4>

            {/* Massive 404 Heading */}
            <h1 
              className="fortyfor massive-heading text-white mb-[30px]"
              style={{
                fontSize: 'clamp(120px, 15vw, 220px)',
                fontWeight: 800,
                letterSpacing: '-0.05em',
                lineHeight: '1',
                fontFamily: 'var(--font-display)'
              }}
            >
              404
            </h1>

            {/* Action Button */}
            <div className="flex justify-center">
              <a 
                href="/" 
                className="fade-page btn btn-secondary btn-sm inline-block uppercase tracking-wider text-center"
                style={{
                  backgroundColor: '#b8c2cc',
                  color: '#ffffff',
                  padding: '10px 24px',
                  borderRadius: '4px',
                  fontWeight: 600,
                  fontSize: '14px',
                  textDecoration: 'none',
                  transition: 'opacity 0.3s ease',
                  lineHeight: '1.2'
                }}
                onMouseOver={(e) => (e.currentTarget.style.opacity = '0.9')}
                onMouseOut={(e) => (e.currentTarget.style.opacity = '1')}
              >
                back to home
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero404;