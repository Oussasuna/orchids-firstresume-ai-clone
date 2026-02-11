import React from 'react';
import Image from 'next/image';

const Testimonials = () => {
  return (
    <section className="bg-white py-[80px] lg:py-[100px] font-sans selection:bg-brand-blue selection:text-white">
      <div className="container mx-auto px-6 max-w-[1248px]">
        {/* Header Section */}
        <div className="text-center mb-12">
          <p className="text-brand-blue text-[14px] font-semibold tracking-wide uppercase mb-3">
            What our users say
          </p>
          <h2 className="text-[36px] lg:text-[42px] font-extrabold text-brand-black mb-10">
            Loved by the community.
          </h2>
          
          {/* Illustration of people reading */}
          <div className="flex justify-center mb-12">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/images/6731ded82cf0cde8f25b019e_FirstResume%20glossary%20Graphics%20wide.avif"
              alt="Diverse group of young people reading and interacting with documents"
              width={422}
              height={140}
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
          {/* Main Large Testimonial */}
          <div className="lg:col-span-1 bg-[#f9f9f7] rounded-[12px] p-8 lg:p-10 flex flex-col justify-between shadow-soft">
            <div>
              <p className="text-[20px] lg:text-[24px] font-bold text-brand-black leading-[1.3] mb-6">
                “We partner with FirstResume because they are the most seamless CV polishing tool in the market empowered by AI”
              </p>
              <a 
                href="https://www.firstresume.ai/post/collaboration-with-cuhk-mba-programme" 
                className="text-brand-blue text-[16px] font-semibold hover:underline inline-block mb-10"
              >
                Read more
              </a>
            </div>
            <div className="flex items-center gap-4 mt-auto">
              <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/images/6718cca0376447dc5a6284a9_FirstResume_pricing_graph-22.avif"
                  alt="CUHK MBA Programme Avatar"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-[18px] font-bold text-brand-black">CUHK MBA Programme</h3>
            </div>
          </div>

          {/* Second Testimonial */}
          <div className="bg-[#f9f9f7] rounded-[12px] p-8 lg:p-10 flex flex-col justify-between shadow-soft">
            <p className="text-[18px] text-brand-black leading-[1.5] mb-8">
              “Tried chatgpt for weeks and got zero interviews... FirstResume got me 3 callbacks in the first month?? actually sounds like me and takes 2 mins. worth every $$”
            </p>
            <div className="flex items-center gap-4">
              <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/images/6718cca073a7e06ce18ffd50_FirstResume_pricing_graph-23.avif"
                  alt="Sarah Avatar"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <div className="text-[16px] font-bold text-brand-black">Sarah</div>
                <div className="text-[14px] text-brand-gray">Product Manager @ Google</div>
              </div>
            </div>
          </div>

          {/* Third Testimonial */}
          <div className="bg-[#f9f9f7] rounded-[12px] p-8 lg:p-10 flex flex-col justify-between shadow-soft">
            <p className="text-[18px] text-brand-black leading-[1.5] mb-8">
              “Been using FirstResume for the past month and wow... applied to 40 jobs already and got 4 interviews! Usually I&apos;d spend forever tweaking each resume but this does it so much better than I could.”
            </p>
            <div className="flex items-center gap-4">
              <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/images/6718cca11021c08545ed4b0a_FirstResume_pricing_graph-24.avif"
                  alt="Michael Avatar"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <div className="text-[16px] font-bold text-brand-black">Michael</div>
                <div className="text-[14px] text-brand-gray">Business Analyst @ PwC</div>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          <div className="bg-[#f9f9f7] py-8 rounded-[12px] text-center border border-[#e5e5e5]">
            <div className="text-[32px] font-extrabold text-brand-black leading-none mb-1">562,192</div>
            <div className="text-[14px] text-brand-gray font-medium uppercase tracking-wider">Users</div>
          </div>
          <div className="bg-[#f9f9f7] py-8 rounded-[12px] text-center border border-[#e5e5e5]">
            <div className="text-[32px] font-extrabold text-brand-black leading-none mb-1">4.9/5</div>
            <div className="text-[14px] text-brand-gray font-medium uppercase tracking-wider">Rating</div>
          </div>
          <div className="bg-[#f9f9f7] py-8 rounded-[12px] text-center border border-[#e5e5e5]">
            <div className="text-[32px] font-extrabold text-brand-black leading-none mb-1">39</div>
            <div className="text-[14px] text-brand-gray font-medium uppercase tracking-wider">Countries</div>
          </div>
          <div className="bg-[#f9f9f7] py-8 rounded-[12px] text-center border border-[#e5e5e5]">
            <div className="text-[32px] font-extrabold text-brand-black leading-none mb-1">625,000+</div>
            <div className="text-[14px] text-brand-gray font-medium uppercase tracking-wider">Job applications</div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="flex justify-center">
          <a
            href="https://app.firstresume.ai"
            className="bg-brand-black text-white px-8 py-4 rounded-full text-[16px] font-bold hover:scale-105 transition-transform duration-200 shadow-lg"
          >
            See for yourself
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;