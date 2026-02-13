import React from 'react';
import Image from 'next/image';
import { 
  Linkedin, 
  Facebook, 
  Instagram, 
  Twitter, 
  Youtube, 
  Music2, 
  MessageSquare,
  ArrowUp
} from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#E9EFF4] pt-24 pb-12 font-sans overflow-hidden">
      {/* Footer Head / CTA Section */}
      <div className="relative text-center mb-24 px-6">
        <button 
          onClick={scrollToTop}
          aria-label="Go to top" 
          className="absolute -top-12 left-1/2 -translate-x-1/2 bg-white w-12 h-12 rounded-full flex items-center justify-center shadow-md hover:bg-gray-50 transition-colors z-10"
        >
          <ArrowUp className="w-5 h-5 text-black" />
        </button>
        
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-[42px] font-bold leading-[1.2] text-black mb-10 max-w-[600px] mx-auto">
            Loopcv Helps 
            <span className="relative inline-block mx-2">
              You
              <svg className="absolute -bottom-2 left-0 w-full" width="80" height="12" viewBox="0 0 80 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2.5 9.5C15.5 3.50002 45.5 -1.99998 77.5 7.5" stroke="black" strokeWidth="3" strokeLinecap="round"/>
              </svg>
            </span>
            find a job faster
          </h2>
          
          <div className="flex justify-center">
            <a 
              href="https://app.loopcv.pro/signup" 
              className="bg-black text-white px-8 py-4 rounded-[4px] font-semibold text-[14px] flex items-center gap-2 hover:opacity-90 transition-all transform hover:-translate-y-1"
            >
              Join the Loopcv community
            </a>
          </div>
        </div>
      </div>

      {/* Footer Body / Links Grid */}
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-4">
          
          {/* Company Info Column */}
          <div className="lg:col-span-3">
            <div className="mb-6">
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-loopcv-pro/assets/images/loopcv-new-logo-footer-2.png" 
                alt="Loopcv logo" 
                width={130} 
                height={35} 
                className="mb-6"
              />
              <p className="text-[14px] text-black leading-relaxed mb-6">
                Automate your job search today. Never miss an opportunity.
              </p>
              <div className="text-[14px] text-black leading-relaxed mb-8">
                24 Eleftheriou Venizelou, 54624,<br />
                Thessaloniki, Greece
              </div>
              <ul className="space-y-2">
                <li><a href="/terms" className="text-[14px] text-black hover:text-[#4a5568] transition-colors">Terms & Conditions</a></li>
                <li><a href="/privacy" className="text-[14px] text-black hover:text-[#4a5568] transition-colors">Privacy</a></li>
              </ul>
            </div>
          </div>

          {/* Features Column */}
          <div className="lg:col-span-3">
            <h3 className="text-[16px] font-bold text-black mb-6">Features</h3>
            <ul className="space-y-3">
              {[
                { label: 'Auto apply', href: '/autoapply' },
                { label: 'One click apply', href: '/manual' },
                { label: 'Job Application Tracker', href: '/job-application-tracker' },
                { label: 'Dynamic Emails', href: '/templates' },
                { label: 'CV Improvements', href: '/stats' },
                { label: 'Exclude Companies', href: '/exclude' },
                { label: 'Job Posting Aggregator', href: '/job-posting-aggregator' },
                { label: 'Job Matching', href: '/matching' },
                { label: 'Job Filtering', href: '/job-filtering' },
                { label: 'Email Finder', href: '/enrichment' },
                { label: 'LinkedIn Apply Extension', href: '/linkedin-auto-apply' },
                { label: 'AI Question Answering', href: '/ai-question-answering' },
                { label: 'AI CV Checker', href: '/ai-cv-checker' },
                { label: 'AI Cover Letter Generator', href: 'https://blog.loopcv.pro/ai-cover-letter-generator/' },
                { label: 'AI CV Builder', href: '/ai-cv-builder' },
                { label: 'AI Mock Interview', href: '/ai-mock-interview' }
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-[14px] text-black hover:text-[#4a5568] transition-colors block">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Clients Column */}
          <div className="lg:col-span-2">
            <h3 className="text-[16px] font-bold text-black mb-6">Our clients</h3>
            <ul className="space-y-3">
              {[
                { label: 'Jobseekers', href: '/jobseekers' },
                { label: 'Bootcamps', href: '/bootcamps' },
                { label: 'Universities', href: '/universities' },
                { label: 'Recruiters', href: '/recruiter' },
                { label: 'Agencies', href: '/foragencies' },
                { label: 'Developers (API)', href: '/developers' },
                { label: 'Career advisors', href: '/career-advisors' },
                { label: 'Resume Writers', href: '/resume-writers' }
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-[14px] text-black hover:text-[#4a5568] transition-colors block">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-2">
            <h3 className="text-[16px] font-bold text-black mb-6">Company</h3>
            <ul className="space-y-3">
              {[
                { label: 'About', href: '/about' },
                { label: 'Careers', href: '/careers' },
                { label: 'Blog', href: 'https://blog.loopcv.pro' },
                { label: 'Pricing', href: '/pricing' }
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-[14px] text-black hover:text-[#4a5568] transition-colors block">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Useful Links Column */}
          <div className="lg:col-span-2">
            <h3 className="text-[16px] font-bold text-black mb-6">Useful links</h3>
            <ul className="space-y-3 mb-8">
              {[
                { label: 'Affiliate program', href: '/affiliate' },
                { label: 'Contact us', href: '/contact' },
                { label: 'Whitelabel', href: '/whitelabel' },
                { label: 'Customer Stories', href: '/customer-stories' },
                { label: 'Cover Letter Templates', href: '/cover-letter-templates' },
                { label: 'CV Templates', href: '/cv-templates' },
                { label: 'Student Discount', href: '/students' },
                { label: 'Marketing Jobs', href: '/marketing-jobs' },
                { label: 'Data Analyst Jobs', href: '/data-analyst' }
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-[14px] text-black hover:text-[#4a5568] transition-colors block">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Social Icons */}
            <div className="flex flex-wrap gap-4 items-center">
              <a href="https://www.linkedin.com/company/13071575/" aria-label="LinkedIn" className="text-black hover:text-[#4a5568] transition-colors">
                <Linkedin className="w-5 h-5" strokeWidth={1.5} />
              </a>
              <a href="https://www.facebook.com/Loopmycv" aria-label="Facebook" className="text-black hover:text-[#4a5568] transition-colors">
                <Facebook className="w-5 h-5" strokeWidth={1.5} />
              </a>
              <a href="https://instagram.com/loopcv_" aria-label="Instagram" className="text-black hover:text-[#4a5568] transition-colors">
                <Instagram className="w-5 h-5" strokeWidth={1.5} />
              </a>
              <a href="https://twitter.com/loopcv" aria-label="Twitter" className="text-black hover:text-[#4a5568] transition-colors">
                <Twitter className="w-5 h-5" strokeWidth={1.5} />
              </a>
              <a href="https://discord.gg/WVK23svY" aria-label="Discord" className="text-black hover:text-[#4a5568] transition-colors">
                <MessageSquare className="w-5 h-5" strokeWidth={1.5} />
              </a>
              <a href="https://www.youtube.com/@loopcv8823" aria-label="Youtube" className="text-black hover:text-[#4a5568] transition-colors">
                <Youtube className="w-5 h-5" strokeWidth={1.5} />
              </a>
              <a href="https://www.tiktok.com/@loopcv_" aria-label="Tiktok" className="text-black hover:text-[#4a5568] transition-colors">
                <Music2 className="w-5 h-5" strokeWidth={1.5} />
              </a>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;