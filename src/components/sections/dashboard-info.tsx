import React from 'react';

const DashboardInfo = () => {
  return (
    <section className="bg-white">
      <div className="container mx-auto px-6">
        {/* 
          This section appears as a floating white card element over the 
          transition area between the hero dashboard preview and 
          the next feature section in the original design.
        */}
        <div className="relative -mt-16 md:-mt-24 z-10">
          <div 
            className="bg-white rounded-[12px] p-8 md:p-12 text-center"
            style={{ 
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)',
              maxWidth: '1140px',
              margin: '0 auto'
            }}
          >
            <div className="flex flex-col items-center justify-center space-y-2">
              <h3 
                className="text-[#000000] font-bold leading-[1.3] mb-0"
                style={{ 
                  fontSize: 'clamp(20px, 4vw, 24px)',
                  fontFamily: 'var(--font-display)' 
                }}
              >
                Trouvez plus de détails pour chaque emploi dans un seul tableau de bord
              </h3>
              <h4 
                className="text-[#000000] font-bold leading-[1.3] opacity-100"
                style={{ 
                  fontSize: 'clamp(18px, 3.5vw, 22px)',
                  fontFamily: 'var(--font-display)'
                }}
              >
                Trouvez plus de détails pour chaque emploi dans un seul tableau de bord
              </h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardInfo;