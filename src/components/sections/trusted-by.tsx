import React from 'react';
import Image from 'next/image';

/**
 * TrustedBy Component
 * 
 * A logo section featuring academic institutional logos such as:
 * Imperial College London, CUHK MBA, HKU Business School, CityU, and PolyU.
 * 
 * Structure:
 * - Title "Trusted around the world" in a small, centered, gray font.
 * - A grid/flex wrap of university and institutional logos.
 */

const TRUSTED_LOGOS = [
  {
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/images/6712068c6a308945356266ed_14-14.avif",
    alt: "HKSTP logo",
    width: 120,
    height: 40,
  },
  {
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/images/6712068cd5ad4023c3c216e0_8-15.avif",
    alt: "Imperial College London logo",
    width: 140,
    height: 48,
  },
  {
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/images/6712068cec734bf960d01b47_1-16.avif",
    alt: "Lingnan University logo",
    width: 130,
    height: 40,
  },
  {
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/images/68de3ca7461dc1e8e2e329b2_HKUBS_Standard_Coloured_S-17.webp",
    alt: "HKU Business School logo",
    width: 100,
    height: 50,
  },
  {
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/images/68de3ca77db09da719256750_CUHK_20MBA_20logo-18.png",
    alt: "CUHK MBA logo",
    width: 90,
    height: 45,
  },
  {
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/images/68de3ca7b4cfca2e5168a935_images-19.png",
    alt: "EdUHK logo",
    width: 130,
    height: 40,
  },
  {
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/svgs/67eba18e4a1c0318c7382bc4_CityU_logo_svg-2.avif",
    alt: "City University of Hong Kong logo",
    width: 100,
    height: 40,
  },
  {
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/images/67eba18ea4e9cb4e445dec2e_polyu-logo-20.avif",
    alt: "PolyU logo",
    width: 150,
    height: 48,
  },
];

const TrustedBy: React.FC = () => {
  return (
    <section 
      className="logos-title-small py-12 md:py-20 bg-white"
      aria-label="Academic Partners"
    >
      <div className="container mx-auto px-6 max-w-[1200px]">
        {/* Section Heading */}
        <div 
          className="clients-tag-2 text-center mb-10 md:mb-12"
          style={{
            fontSize: '14px',
            color: '#666666',
            fontWeight: 500,
            letterSpacing: '0.05em',
            textTransform: 'none'
          }}
        >
          Trusted around the world
        </div>

        {/* Logo Container */}
        <div 
          className="clients-wrapper-three-2 flex flex-wrap justify-center items-center gap-x-8 gap-y-8 md:gap-x-12 md:gap-y-10"
        >
          {TRUSTED_LOGOS.map((logo, index) => (
            <div 
              key={index} 
              className="flex items-center justify-center opacity-90 transition-opacity hover:opacity-100"
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                className="clients-image-three-2 object-contain filter grayscale-[0.2] transition-transform duration-300 hover:scale-105"
                style={{
                  maxHeight: '48px',
                  width: 'auto'
                }}
              />
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};

export default TrustedBy;