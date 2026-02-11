import React from 'react';

const DemoVideo = () => {
  return (
    <section className="bg-white flex flex-col items-center justify-center">
      <div className="container mx-auto px-6 flex flex-col items-center">
        {/*
          The video section in the provided screenshot is positioned centrally within the hero/trust-bar area.
          Based on the HTML structure and computed styles:
          - div-block-88 contains the youtube embed.
          - The video uses an iframe with source "https://www.youtube.com/embed/cBSt6MmDXXY?rel=0&amp;controls=1&amp;autoplay=1&amp;mute=1&amp;start=0"
          - Global design tokens suggest rounded corners (radius-lg: 1.5rem / 24px) for videos and containers.
        */}
        <div className="w-full max-w-[1000px] mb-20">
          <div 
            className="relative overflow-hidden shadow-soft"
            style={{
              paddingTop: '56.25%', // 16:9 Aspect Ratio
              borderRadius: '1.5rem', // radius-lg from design system
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)'
            }}
          >
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src="https://www.youtube.com/embed/cBSt6MmDXXY?rel=0&controls=1&autoplay=1&mute=1&start=0"
              title="FirstResume Platform Demonstration"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </div>

      <style jsx global>{`
        /* Overriding any default iframe styles if necessary to ensure pixel perfection */
        .w-embed-youtubevideo {
          width: 100%;
          position: relative;
        }
        .w-embed-youtubevideo iframe {
          width: 100%;
          border: none;
        }
      `}</style>
    </section>
  );
};

export default DemoVideo;