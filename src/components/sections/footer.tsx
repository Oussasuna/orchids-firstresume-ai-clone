import React from 'react';
import Image from 'next/image';

const Footer = () => {
  return (
    <footer className="w-full bg-white flex flex-col items-center">
      {/* Top CTA Section */}
      <section className="w-full pt-[80px] pb-[40px] px-6 text-center">
        <h2 className="text-[42px] font-extrabold text-[#1a1a1a] mb-6 tracking-tight">
          Your success begins here.
        </h2>
        <div className="flex justify-center mb-12">
          <a
            href="https://app.firstresume.ai"
            className="bg-[#1a1a1a] text-white px-8 py-[14px] rounded-full font-semibold text-[16px] hover:opacity-90 transition-all"
          >
            Get Started Now
          </a>
        </div>
        
        {/* App Interface Preview Screenshot */}
        <div className="max-w-[1000px] mx-auto overflow-hidden rounded-t-[32px] border-x-[12px] border-t-[12px] border-[#9bc4e8] shadow-soft">
          <img 
            src="https://cdn.prod.website-files.com/67065b18171e78a558433e90/679237bfb1d8e6c708170e72_landing%20page%20at%20the%20end.avif" 
            alt="FirstResume App Interface showing Tailored application for every job"
            className="w-full h-auto block"
          />
        </div>
      </section>

      {/* Main Footer Links & Branding */}
      <div className="w-full border-t border-[#e5e5e5] pt-[80px] pb-10">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 text-left">
          {/* Logo Column */}
          <div className="col-span-1">
            <a href="/" className="inline-block mb-8">
              <img 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/images/68b9090815615209acfcecb0_Firstresume_20Logo_20with-1.png" 
                alt="FirstResume Logo" 
                width={172} 
                height={43}
              />
            </a>
          </div>

          {/* Product Column */}
          <div className="flex flex-col">
            <h4 className="text-[12px] font-bold uppercase tracking-wider text-[#1a1a1a] mb-6">Product</h4>
            <div className="flex flex-col space-y-3">
              <a href="/features/ai-resume-builder" className="text-[#666666] text-[14px] hover:text-[#0099ff] transition-colors">AI Resume</a>
              <a href="/features/ai-cover-letter-generator" className="text-[#666666] text-[14px] hover:text-[#0099ff] transition-colors">AI Cover Letter</a>
              <a href="#" className="text-[#666666] text-[14px] hover:text-[#0099ff] transition-colors">AI Outreach Email</a>
              <a href="#" className="text-[#666666] text-[14px] hover:text-[#0099ff] transition-colors">AI Interview Prep</a>
              <a href="#" className="text-[#666666] text-[14px] hover:text-[#0099ff] transition-colors">Job Application Tracker</a>
              <a href="#" className="text-[#666666] text-[14px] hover:text-[#0099ff] transition-colors">AI Job Matching</a>
              <a href="/pricing" className="text-[#666666] text-[14px] hover:text-[#0099ff] transition-colors">Pricing</a>
            </div>
          </div>

          {/* Resources Column */}
          <div className="flex flex-col">
            <h4 className="text-[12px] font-bold uppercase tracking-wider text-[#1a1a1a] mb-6">Resources</h4>
            <div className="flex flex-col space-y-3">
              <a href="/about" className="text-[#666666] text-[14px] hover:text-[#0099ff] transition-colors">About Us</a>
              <a href="/blog" className="text-[#666666] text-[14px] hover:text-[#0099ff] transition-colors">Blog</a>
              <a href="/glossary" className="text-[#666666] text-[14px] hover:text-[#0099ff] transition-colors">Career Glossary</a>
              <a href="#" className="text-[#666666] text-[14px] hover:text-[#0099ff] transition-colors">Product Roadmap</a>
              <a href="#" className="text-[#666666] text-[14px] hover:text-[#0099ff] transition-colors">Feedback</a>
              <a href="#" className="text-[#666666] text-[14px] hover:text-[#0099ff] transition-colors">Terms & Conditions</a>
              <a href="#" className="text-[#666666] text-[14px] hover:text-[#0099ff] transition-colors">Privacy Policy</a>
            </div>
          </div>

          {/* Follow Us Column */}
          <div className="flex flex-col">
            <h4 className="text-[12px] font-bold uppercase tracking-wider text-[#1a1a1a] mb-6">Follow Us</h4>
            <div className="flex flex-col space-y-4">
              <a href="/contact-us" className="text-[#666666] text-[14px] hover:text-[#0099ff] transition-colors">Contact Us</a>
              <div className="flex space-x-3">
                <a href="https://x.com/firstresumeai" className="hover:opacity-80 transition-opacity">
                  <Image 
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/images/67174bb23e82a55c540728a0_twitter-2.avif" 
                    alt="Twitter" 
                    width={32} 
                    height={32} 
                  />
                </a>
                <a href="https://www.instagram.com/firstresume_ai/" className="hover:opacity-80 transition-opacity">
                  <Image 
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/images/67174bc389304f4be072fe4e_instagram-3.avif" 
                    alt="Instagram" 
                    width={32} 
                    height={32} 
                  />
                </a>
                <a href="https://discord.gg/FXkNtWPG3B" className="hover:opacity-80 transition-opacity">
                  <Image 
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/images/67174bb2c0a7cbe6e618638e_discord-4.avif" 
                    alt="Discord" 
                    width={32} 
                    height={32} 
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom Bar */}
      <div className="w-full border-t border-[#e5e5e5] py-6 text-center">
        <p className="text-[#666666] text-[12px]">
          Made by FirstResume with <span className="text-red-500">&#10084;&#65039;</span> | Copyright &copy; 2024 FirstResume
        </p>
      </div>
    </footer>
  );
};

export default Footer;
