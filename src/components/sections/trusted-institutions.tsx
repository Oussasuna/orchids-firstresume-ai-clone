import React from 'react';
import Image from 'next/image';

const TrustedInstitutions = () => {
  const logos = [
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-firstresume-ai/assets/images/6712068cd5ad4023c3c216e0_8-6.avif",
      alt: "AriseHealth logo",
    },
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-firstresume-ai/assets/images/6712068cec734bf960d01b47_1-7.avif",
      alt: "OE logo",
    },
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-firstresume-ai/assets/images/68de3ca7461dc1e8e2e329b2_HKUBS_Standard_Coloured_S-8.webp",
      alt: "HKUBS logo",
    },
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-firstresume-ai/assets/images/68de3ca77db09da719256750_CUHK_20MBA_20logo-9.png",
      alt: "CUHK MBA logo",
    },
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-firstresume-ai/assets/images/68de3ca7b4cfca2e5168a935_images-10.png",
      alt: "University image logo",
    },
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-firstresume-ai/assets/images/67eba18ea4e9cb4e445dec2e_polyu-logo-11.avif",
      alt: "PolyU logo",
    },
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-firstresume-ai/assets/images/6909babb81d372bcb4e3eab9_GEU-12.png",
      alt: "GEU logo",
    },
  ];

  return (
    <section className="bg-white w-full overflow-hidden">
      <div className="container mx-auto px-6 py-10 lg:py-16">
        <div className="flex flex-col items-center">
          {/* Tagline */}
          <div 
            className="text-[#666666] text-sm md:text-base font-medium mb-10 text-center tracking-tight"
            style={{ 
              fontFamily: 'Inter, sans-serif',
              lineHeight: '1.4'
            }}
          >
            Trusted by education institutions around the world
          </div>

          {/* Logo Grid/Wrapper */}
          <div className="w-full relative">
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 lg:gap-16">
              {logos.map((logo, index) => (
                <div 
                  key={index} 
                  className="flex items-center justify-center filter grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                >
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={140}
                    height={60}
                    className="max-h-[30px] md:max-h-[40px] lg:max-h-[48px] w-auto object-contain"
                    priority={index < 4}
                  />
                </div>
              ))}
            </div>
            
            {/* Subtle Gradient Fades for a "scroll" feel if mobile, though here it's a centered wrap */}
            <div className="absolute top-0 bottom-0 left-0 w-8 bg-gradient-to-r from-white to-transparent pointer-events-none hidden md:block" />
            <div className="absolute top-0 bottom-0 right-0 w-8 bg-gradient-to-l from-white to-transparent pointer-events-none hidden md:block" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedInstitutions;