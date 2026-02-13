import React from 'react';

const TrustBanner = () => {
  return (
    <div className="container">
      <div 
        className="section is-sm pt-0 pb-0" 
        style={{ 
          paddingTop: '0px', 
          paddingBottom: '0px' 
        }}
      >
        <div 
          className="section section-companies has-style1" 
          style={{ 
            paddingTop: '60px', 
            paddingBottom: '60px' 
          }}
        >
          <div 
            className="row min-30 flex center justify-center items-center" 
            style={{ 
              display: 'flex', 
              flexWrap: 'wrap', 
              marginLeft: '-15px', 
              marginRight: '-15px' 
            }}
          >
            <div 
              className="col-lg-12 col-md-12 col-12 text-center" 
              style={{ 
                flex: '0 0 100%', 
                maxWidth: '100%', 
                paddingLeft: '15px', 
                paddingRight: '15px',
                textAlign: 'center'
              }}
            >
              <h3 
                style={{ 
                  fontSize: '24px', 
                  fontWeight: '600', 
                  lineHeight: '1.4', 
                  color: '#000000',
                  margin: '0'
                }}
              >
                Not sure if your CV is good? Use our AI Checker to find your weaknesses
              </h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustBanner;