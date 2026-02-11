import Image from 'next/image';

const ValueProps = () => {
  return (
    <section className="py-[80px] md:py-[100px] px-6 bg-white overflow-hidden">
      <div className="max-w-[1200px] mx-auto">
        <div className="bg-[#f9f9f7] rounded-[32px] p-8 md:p-[60px]">
            {/* Icon and Headline */}
            <div className="mb-10">
              <div className="mb-6">
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/svgs/6707642926c2f09fcad827ca_8-1.svg"
                  alt="Sparkle icon"
                  width={35}
                  height={35}
                  className="inline-block" />
              </div>
              <h2 className="text-[24px] md:text-[32px] font-bold text-[#1a1a1a] leading-[1.3] tracking-[-0.01em] max-w-[800px]">
                Struggling with job hunt? We use AI maximise your job application success rate and minimise the time and effort you need to spend doing it.
              </h2>
            </div>

            {/* Values Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0">
              <div className="flex flex-col md:px-8 md:first:pl-0">
                <h3 className="text-[42px] font-extrabold text-[#1a1a1a] leading-none mb-2">
                  1 click
                </h3>
                <p className="text-[18px] text-[#666666] leading-snug">
                  AI resume builder
                </p>
              </div>

              <div className="flex flex-col md:px-8 md:border-l border-[#e5e5e5]">
                <h3 className="text-[42px] font-extrabold text-[#1a1a1a] leading-none mb-2 whitespace-nowrap">
                  1 minute
                </h3>
                <p className="text-[18px] text-[#666666] leading-snug">
                  per job application
                </p>
              </div>

              <div className="flex flex-col md:px-8 md:border-l border-[#e5e5e5]">
                <h3 className="text-[42px] font-extrabold text-[#1a1a1a] leading-none mb-2">
                  10X
                </h3>
                <p className="text-[18px] text-[#666666] leading-snug">
                  your interview rate
                </p>
              </div>
            </div>
          </div>
      </div>
    </section>
  );
};

export default ValueProps;
