import React from 'react';
import Image from 'next/image';
import { 
  Linkedin, 
  Facebook, 
  Instagram, 
  Twitter, 
  Youtube, 
  ChevronUp,
  ArrowRight
} from 'lucide-react';

/**
 * Footer component for LoopCV.
 * Replicates the multi-column layout with CTA, logo, address, legal, and categorized links.
 * Theme: Light (using #E9EEF2 background and #000000 text keys).
 */
const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer bg-[#E9EEF2] w-full pt-0">
      {/* Top Section with CTA */}
      <div className="footer-head relative border-b border-[#DFE6ED]">
        <div className="absolute left-1/2 -top-6 -translate-x-1/2 z-10">
          <button 
            onClick={scrollToTop}
            aria-label="Go to top"
            className="w-12 h-12 bg-[#94A3B8] hover:bg-[#64748B] text-white rounded-full flex items-center justify-center transition-colors shadow-sm"
          >
            <ChevronUp size={24} strokeWidth={3} />
          </button>
        </div>
        
        <div className="container mx-auto px-[30px] pt-[80px] pb-[80px]">
          <h2 className="text-[36px] font-bold text-center leading-[1.2] max-w-[800px] mx-auto text-black mb-10">
            Loopcv Helps <span className="relative inline-block px-1">
              You
              <svg 
                className="absolute -bottom-1 left-0 w-full h-[6px]" 
                viewBox="0 0 100 6" 
                fill="none" 
                preserveAspectRatio="none"
              >
                <path d="M2 4.5C20 1.5 60 1.5 98 4.5" stroke="#FF3131" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span> find a job faster
          </h2>
          
          <div className="flex justify-center">
            <a 
              href="https://app.loopcv.pro/signup" 
              className="bg-black text-white px-8 py-3 rounded-[5px] font-semibold text-[16px] flex items-center gap-2 hover:bg-[#1A1A1A] transition-colors"
            >
              Join the Loopcv community
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Body */}
      <div className="footer-body py-16">
        <div className="container mx-auto px-[30px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-4">
            
            {/* Logo & Contact Info */}
            <div className="lg:col-span-3">
              <div className="mb-6">
                <Image 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-loopcv-pro/assets/images/loopcv-new-logo-footer-7.png" 
                  alt="LoopCV logo"
                  width={150}
                  height={40}
                  className="mb-4"
                />
                <p className="text-[14px] text-black font-medium leading-[1.6] max-w-[240px]">
                  Automate your job search today. Never miss an opportunity.
                </p>
              </div>
              
              <div className="text-[14px] text-[#4A4A4A] mb-6 leading-[1.6]">
                24 Eleftheriou Venizelou, 54624,<br />
                Thessaloniki, Greece
              </div>
              
              <ul className="space-y-2">
                <li><a href="/terms" className="text-[14px] font-medium text-black hover:text-[#2D74FF] transition-colors">Terms & Conditions</a></li>
                <li><a href="/privacy" className="text-[14px] font-medium text-black hover:text-[#2D74FF] transition-colors">Privacy</a></li>
              </ul>
            </div>

            {/* Features Column */}
            <div className="lg:col-span-3">
              <h3 className="text-[16px] font-bold text-black mb-6">Features</h3>
              <ul className="space-y-3">
                {[
                  { name: "Auto apply", href: "/autoapply" },
                  { name: "One click apply", href: "/manual" },
                  { name: "Job Application Tracker", href: "/job-application-tracker" },
                  { name: "Dynamic Emails", href: "/templates" },
                  { name: "CV Improvements", href: "/stats" },
                  { name: "Exclude Companies", href: "/exclude" },
                  { name: "Job Posting Aggregator", href: "/job-posting-aggregator" },
                  { name: "Job Matching", href: "/matching" },
                  { name: "Job Filtering", href: "/job-filtering" },
                  { name: "Email Finder", href: "/enrichment" },
                  { name: "LinkedIn Apply Extension", href: "/linkedin-auto-apply" },
                  { name: "AI Question Answering", href: "/ai-question-answering" },
                  { name: "AI CV Checker", href: "/ai-cv-checker" },
                  { name: "AI Cover Letter Generator", href: "https://blog.loopcv.pro/ai-cover-letter-generator/" },
                  { name: "AI CV Builder", href: "/ai-cv-builder" },
                  { name: "AI Mock Interview", href: "/ai-mock-interview" }
                ].map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="text-[14px] text-[#4A4A4A] hover:text-black transition-colors block leading-tight">
                      {link.name}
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
                  { name: "Jobseekers", href: "/jobseekers" },
                  { name: "Bootcamps", href: "/bootcamps" },
                  { name: "Universities", href: "/universities" },
                  { name: "Recruiters", href: "/recruiter" },
                  { name: "Agencies", href: "/foragencies" },
                  { name: "Developers (API)", href: "/developers" },
                  { name: "Career advisors", href: "/career-advisors" },
                  { name: "Resume Writers", href: "/resume-writers" }
                ].map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="text-[14px] text-[#4A4A4A] hover:text-black transition-colors block leading-tight">
                      {link.name}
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
                  { name: "About", href: "/about" },
                  { name: "Careers", href: "/careers" },
                  { name: "Blog", href: "https://blog.loopcv.pro" },
                  { name: "Pricing", href: "/pricing" }
                ].map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="text-[14px] text-[#4A4A4A] hover:text-black transition-colors block leading-tight">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Useful Links & Socials Column */}
            <div className="lg:col-span-2">
              <h3 className="text-[16px] font-bold text-black mb-6">Useful links</h3>
              <ul className="space-y-3 mb-8">
                {[
                  { name: "Affiliate program", href: "/affiliate" },
                  { name: "Contact us", href: "/contact" },
                  { name: "Whitelabel", href: "/whitelabel" },
                  { name: "Customer Stories", href: "/customer-stories" },
                  { name: "Cover Letter Templates", href: "/cover-letter-templates" },
                  { name: "CV Templates", href: "/cv-templates" },
                  { name: "Student Discount", href: "/students" },
                  { name: "Marketing Jobs", href: "/marketing-jobs" },
                  { name: "Data Analyst Jobs", href: "/data-analyst" }
                ].map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="text-[14px] text-[#4A4A4A] hover:text-black transition-colors block leading-tight">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-4 text-[#4A4A4A]">
                <a href="https://www.linkedin.com/company/13071575/" aria-label="LinkedIn" className="hover:text-black transition-colors">
                  <Linkedin size={20} fill="currentColor" strokeWidth={0} />
                </a>
                <a href="https://www.facebook.com/Loopmycv" aria-label="Facebook" className="hover:text-black transition-colors">
                  <Facebook size={20} fill="currentColor" strokeWidth={0} />
                </a>
                <a href="https://instagram.com/loopcv_" aria-label="Instagram" className="hover:text-black transition-colors">
                  <Instagram size={20} />
                </a>
                <a href="https://twitter.com/loopcv" aria-label="Twitter" className="hover:text-black transition-colors">
                  <Twitter size={20} fill="currentColor" strokeWidth={0} />
                </a>
                <a href="https://www.youtube.com/@loopcv8823" aria-label="Youtube" className="hover:text-black transition-colors">
                  <Youtube size={20} fill="currentColor" strokeWidth={0} />
                </a>
                <a href="https://discord.gg/WVK23svY" aria-label="Discord" className="hover:text-black transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107a14.37 14.37 0 0 0 1.226 1.994a.075.075 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.419c0 1.334-.956 2.419-2.157 2.419zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.419c0 1.334-.946 2.419-2.157 2.419z"/>
                  </svg>
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
      
      {/* Help Widget Minimal Placeholder */}
      <div className="fixed bottom-4 right-4 z-50">
        <button className="flex items-center gap-2 bg-[#006064] text-white px-4 py-2 rounded-full text-[14px] font-medium shadow-lg">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
          Help
        </button>
      </div>
    </footer>
  );
};

export default Footer;