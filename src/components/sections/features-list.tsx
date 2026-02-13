import React from 'react';
import { ListIcon } from 'lucide-react';

const FeaturesList = () => {
  return (
    <section className="section is-sm section-feautures" style={{ paddingTop: '100px', paddingBottom: '100px', backgroundColor: '#ffffff' }}>
      <div className="container" style={{ maxWidth: '1140px', marginLeft: 'auto', marginRight: 'auto', paddingLeft: '1.5rem', paddingRight: '1.5rem' }}>
        <div className="flex flex-wrap items-center" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Left Column: Numbered List */}
          <div className="w-full lg:w-[58.33%]" style={{ flexBasis: '58.33%', maxWidth: '58.33%', paddingRight: '15px', paddingLeft: '15px' }}>
            <div className="section-head" style={{ marginBottom: '24px' }}>
              <h2 className="section-title" style={{ fontSize: '36px', fontWeight: '700', lineHeight: '1.3', color: '#000000', marginBottom: '24px' }}>
                Use our AI CV Checker for free
              </h2>
              
              <ol className="list-styled-numbers" style={{ listStyle: 'none', padding: '0', margin: '0 0 30px' }}>
                <li data-step="01" className="relative pl-12 mb-6" style={{ position: 'relative', paddingLeft: '3.5rem', marginBottom: '1.5rem' }}>
                  <span className="absolute left-0 top-0 border-b-2 border-[#cbd5e0] text-[#cbd5e0] font-bold text-lg" style={{ position: 'absolute', left: 0, top: 0, fontSize: '18px', fontWeight: '700', color: '#cbd5e0', borderBottom: '2px solid #cbd5e0' }}>
                    01
                  </span>
                  <span style={{ fontSize: '18px', fontWeight: '400', lineHeight: '1.6', color: '#4a5568' }}>
                    Upload your CV (one or multiple versions of your resume) in our automated AI checker
                  </span>
                </li>
                <li data-step="02" className="relative pl-12 mb-6" style={{ position: 'relative', paddingLeft: '3.5rem', marginBottom: '1.5rem' }}>
                  <span className="absolute left-0 top-0 border-b-2 border-[#cbd5e0] text-[#cbd5e0] font-bold text-lg" style={{ position: 'absolute', left: 0, top: 0, fontSize: '18px', fontWeight: '700', color: '#cbd5e0', borderBottom: '2px solid #cbd5e0' }}>
                    02
                  </span>
                  <span style={{ fontSize: '18px', fontWeight: '400', lineHeight: '1.6', color: '#4a5568' }}>
                    Loopcv will scan your CV and identify if it follows the best practices and if it is ATS friendly
                  </span>
                </li>
                <li data-step="03" className="relative pl-12 mb-6" style={{ position: 'relative', paddingLeft: '3.5rem', marginBottom: '1.5rem' }}>
                  <span className="absolute left-0 top-0 border-b-2 border-[#cbd5e0] text-[#cbd5e0] font-bold text-lg" style={{ position: 'absolute', left: 0, top: 0, fontSize: '18px', fontWeight: '700', color: '#cbd5e0', borderBottom: '2px solid #cbd5e0' }}>
                    03
                  </span>
                  <span style={{ fontSize: '18px', fontWeight: '400', lineHeight: '1.6', color: '#4a5568' }}>
                    Loopcv will use AI to provide targeted recommendations for your resume to make it ATS friendly and get you interviews!
                  </span>
                </li>
                <li data-step="04" className="relative pl-12" style={{ position: 'relative', paddingLeft: '3.5rem' }}>
                  <span className="absolute left-0 top-0 border-b-2 border-[#cbd5e0] text-[#cbd5e0] font-bold text-lg" style={{ position: 'absolute', left: 0, top: 0, fontSize: '18px', fontWeight: '700', color: '#cbd5e0', borderBottom: '2px solid #cbd5e0' }}>
                    04
                  </span>
                  <span style={{ fontSize: '18px', fontWeight: '400', lineHeight: '1.6', color: '#4a5568' }}>
                    Once you finalize your CV and ensure that you have a high score in our AI CV Checker, set this CV as your default CV and start automating your job applications with AI
                  </span>
                </li>
              </ol>

              <a 
                href="https://app.loopcv.pro/signup" 
                className="btn btn-secondary btn-outline"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '10px 24px',
                  border: '1px solid #6c757d',
                  borderRadius: '4px',
                  fontWeight: '600',
                  fontSize: '16px',
                  color: '#6c757d',
                  backgroundColor: 'transparent',
                  transition: 'all 0.2s ease',
                  textDecoration: 'none',
                  marginTop: '1rem'
                }}
              >
                Start today
              </a>
            </div>
          </div>

          {/* Right Column: Shadowed Card */}
          <div className="w-full lg:w-[41.66%]" style={{ flexBasis: '41.66%', maxWidth: '41.66%', paddingRight: '15px', paddingLeft: '15px' }}>
            <div className="boxes" style={{ display: 'flex', justifyContent: 'center' }}>
              <div 
                className="box has-shadow"
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '12px',
                  padding: '2rem',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
                  border: '1px solid #e9ecef',
                  maxWidth: '100%',
                  width: '100%'
                }}
              >
                <div className="box-icon" style={{ marginBottom: '1.5rem', color: '#000000' }}>
                  <ListIcon size={32} strokeWidth={1.5} />
                </div>
                <h3 
                  className="box-title" 
                  style={{ 
                    fontSize: '24px', 
                    fontWeight: '600', 
                    lineHeight: '1.4', 
                    marginBottom: '1rem',
                    color: '#000000' 
                  }}
                >
                  Tired of applying and getting ghosted?
                </h3>
                <p 
                  className="box-desc" 
                  style={{ 
                    fontSize: '18px', 
                    fontWeight: '400', 
                    lineHeight: '1.6', 
                    color: '#4a5568',
                    margin: 0
                  }}
                >
                  Before sending a job application, make sure that your CV follows the best practices. Most ATS platforms will reject your CV automatically if the best practices and industry keywords do not exist. That's why we built our automated resume checker tool! To help you get instant feedback for your CV for free and get an instant score of your Resume online with a click of a button. Our CV Checker uses AI to scan your CV, give you targeted recommendations and help you increase your resume score!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesList;