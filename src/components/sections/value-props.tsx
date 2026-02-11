import React from 'react';
import Image from 'next/image';

const ValueProps = () => {
  return (
    <section className="bg-white py-20 md:py-32 overflow-hidden">
      <div className="container max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-24">
          
          {/* Illustration Column */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[450px]">
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-firstresume-ai/assets/images/67d92b140562f386df7fd462_FR_20Graphics_20_2_-13.avif"
                alt="Cartoon-style illustration of diverse smiling faces, including students with graduation caps and individuals with different hairstyles and accessories."
                width={450}
                height={450}
                className="w-full h-auto object-contain"
                priority
              />
            </div>
          </div>

          {/* Metric Box Column */}
          <div className="w-full lg:w-1/2">
            <div className="bg-[#f8f7f5] rounded-[24px] p-8 md:p-12 shadow-sm border border-[#e5e7eb] max-w-[540px]">
              {/* Icon & Slogan */}
              <div className="mb-10">
                <div className="mb-4">
                  <Image 
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-firstresume-ai/assets/svgs/6707642926c2f09fcad827ca_8-2.svg"
                    alt="Sparkle icon"
                    width={35}
                    height={35}
                    className="h-9 w-auto"
                  />
                </div>
                <h2 className="text-[24px] md:text-[32px] font-bold leading-[1.2] text-black tracking-tight">
                  AI career partner for your students that perfects that job applications.
                </h2>
              </div>

              {/* Metrics Grid */}
              <div className="flex flex-col gap-8">
                {/* Metric 1 */}
                <div className="pl-6 border-l-2 border-[#e5e7eb]">
                  <h3 className="text-[36px] md:text-[42px] font-extrabold text-black leading-none mb-1">
                    1 click
                  </h3>
                  <p className="text-[#666666] text-[16px] md:text-[18px]">
                    AI resume builder
                  </p>
                </div>

                {/* Metric 2 */}
                <div className="pl-6 border-l-2 border-[#e5e7eb]">
                  <h3 className="text-[36px] md:text-[42px] font-extrabold text-black leading-none mb-1">
                    1 minute
                  </h3>
                  <p className="text-[#666666] text-[16px] md:text-[18px]">
                    per job application
                  </p>
                </div>

                {/* Metric 3 */}
                <div className="pl-6 border-l-2 border-[#e5e7eb]">
                  <h3 className="text-[36px] md:text-[42px] font-extrabold text-black leading-none mb-1">
                    10X
                  </h3>
                  <p className="text-[#666666] text-[16px] md:text-[18px]">
                    Interview rate
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ValueProps;