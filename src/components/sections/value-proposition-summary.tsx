import React from 'react';

const ValuePropositionSummary = () => {
  return (
    <div className="container">
      {/* 
        The HTML structure shows this is a narrow summary bar 
        contained within a specific section hierarchy: 
        container > section is-sm pt-0 pb-0 > section section-companies has-style1
      */}
      <div 
        className="pt-0 pb-0" 
        style={{
          paddingTop: '0px',
          paddingBottom: '0px'
        }}
      >
        <div 
          className="bg-white"
          style={{
            paddingTop: '60px',
            paddingBottom: '60px',
            borderRadius: '12px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)',
            position: 'relative',
            zIndex: 10,
            marginTop: '-60px' // Observed overlap in screenshots where the summary sits partly on the hero's lower decoration
          }}
        >
          <div className="flex justify-center items-center">
            <div className="w-full max-w-[1200px] text-center px-6">
              <p 
                className="mb-4"
                style={{
                  color: '#555555',
                  fontSize: '18px',
                  fontWeight: 400,
                  lineHeight: '1.6',
                  margin: '0 0 8px 0',
                  fontFamily: 'var(--font-sans)',
                }}
              >
                Nous remplissons automatiquement les formulaires de demande d&apos;emploi avec vos données personnelles.
              </p>
              <p 
                style={{
                  color: '#555555',
                  fontSize: '18px',
                  fontWeight: 400,
                  lineHeight: '1.6',
                  margin: 0,
                  fontFamily: 'var(--font-sans)',
                }}
              >
                Nous téléchargeons votre CV et nous cliquons sur le bouton &quot;Envoyer&quot;.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ValuePropositionSummary;