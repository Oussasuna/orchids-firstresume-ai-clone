import React from 'react';
import Image from 'next/image';
import { 
  Linkedin, 
  Facebook, 
  Instagram, 
  Twitter, 
  ChevronUp, 
  Youtube,
  Send
} from 'lucide-react';

/**
 * Footer Component
 * Cloned based on provided design instructions and assets.
 * Pixel perfect reproduction of the Loopcv footer.
 */

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer bg-[#e8ebf0] font-sans">
      {/* Footer Call-to-Action Section */}
      <div className="footer-head relative pt-[80px] pb-[80px]">
        {/* Back to top button */}
        <button 
          onClick={scrollToTop}
          id="button" 
          aria-label="Go to top" 
          className="to-top absolute left-1/2 -top-[25px] -translate-x-1/2 w-[50px] h-[50px] bg-[#9ca3af] rounded-full flex items-center justify-center text-white transition-opacity hover:opacity-80 z-10"
        >
          <ChevronUp size={24} />
        </button>

        <div className="container mx-auto px-[15px]">
          <h2 className="section-title text-center text-[#000000] text-[36px] font-bold leading-[1.2] mb-0">
            Loopcv Helps 
            <span className="draw1 mx-2"> You </span>
            find a job faster
          </h2>
          
          <div className="flex justify-center mt-[40px]">
            <a 
              href="https://app.loopcv.pro/signup" 
              className="btn btn-primary bg-[#000000] text-white px-[24px] py-[12px] rounded-[4px] font-semibold text-[15px] flex items-center gap-2 group transition-all hover:opacity-85"
            >
              Join the Loopcv community
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Body */}
      <div className="footer-body bg-[#e8ebf0] pt-[40px] pb-[80px] border-t border-[#d4d4d8]">
        <div className="container mx-auto px-[15px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-10 lg:gap-x-8">
            
            {/* Column 1: Logo & Address */}
            <div className="lg:col-span-3">
              <div className="footer-desc">
                <div className="logo mb-6">
                  <Image 
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-loopcv-pro/assets/images/loopcv-new-logo-footer-3.png" 
                    alt="new logo - loopcv" 
                    width={150} 
                    height={40} 
                    className="h-auto"
                  />
                </div>
                <p className="text-[#000000] text-[15px] mb-4 leading-relaxed">
                  Automate your job search today. Never miss an opportunity.
                </p>
                <div className="text-[#4a4a4a] text-[14px] mb-6">
                  24 Eleftheriou Venizelou, 54624, Thessaloniki, Greece
                </div>
                <ul className="flex flex-col gap-2">
                  <li>
                    <a href="/terms" className="text-[#4a4a4a] text-[14px] hover:text-[#000000] transition-colors">
                      Terms & Conditions
                    </a>
                  </li>
                  <li>
                    <a href="/privacy" className="text-[#4a4a4a] text-[14px] hover:text-[#000000] transition-colors">
                      Privacy Policy
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Column 2: Features */}
            <div className="lg:col-span-3 col-span-1">
              <h3 className="text-[#000000] text-[18px] font-bold mb-6">Features</h3>
              <ul className="list-items space-y-3">
                {[
                  { label: "Auto apply", href: "/autoapply" },
                  { label: "One click apply", href: "/manual" },
                  { label: "Job Application Tracker", href: "/job-application-tracker" },
                  { label: "Dynamic Emails", href: "/templates" },
                  { label: "CV Improvements", href: "/stats" },
                  { label: "Exclude Companies", href: "/exclude" },
                  { label: "Job Posting Aggregator", href: "/job-posting-aggregator" },
                  { label: "Job Matching", href: "/matching" },
                  { label: "Job Filtering", href: "/job-filtering" },
                  { label: "Email Finder", href: "/enrichment" },
                  { label: "LinkedIn Apply Extension", href: "/linkedin-auto-apply" },
                  { label: "AI Question Answering", href: "/ai-question-answering" },
                  { label: "AI CV Checker", href: "/ai-cv-checker" },
                  { label: "AI Cover Letter Generator", href: "https://blog.loopcv.pro/ai-cover-letter-generator/" },
                  { label: "AI CV Builder", href: "/ai-cv-builder" },
                  { label: "AI Mock Interview", href: "/ai-mock-interview" }
                ].map((item, idx) => (
                  <li key={idx}>
                    <a href={item.href} className="text-[#000000] text-[15px] hover:text-[#4a4a4a] transition-colors">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Our clients */}
            <div className="lg:col-span-2 col-span-1">
              <h3 className="text-[#000000] text-[18px] font-bold mb-6">Our clients</h3>
              <ul className="list-items space-y-3">
                {[
                  { label: "Jobseekers", href: "/jobseekers" },
                  { label: "Bootcamps", href: "/bootcamps" },
                  { label: "Universities", href: "/universities" },
                  { label: "Recruiters", href: "/recruiter" },
                  { label: "Agencies", href: "/foragencies" },
                  { label: "Developers (API)", href: "/developers" },
                  { label: "Career advisors", href: "/career-advisors" },
                  { label: "Resume Writers", href: "/resume-writers" }
                ].map((item, idx) => (
                  <li key={idx}>
                    <a href={item.href} className="text-[#000000] text-[15px] hover:text-[#4a4a4a] transition-colors">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Company */}
            <div className="lg:col-span-2 col-span-1">
              <h3 className="text-[#000000] text-[18px] font-bold mb-6">Company</h3>
              <ul className="list-items space-y-3">
                {[
                  { label: "About", href: "/about" },
                  { label: "Careers", href: "/careers" },
                  { label: "Blog", href: "https://blog.loopcv.pro" },
                  { label: "Pricing", href: "/pricing" }
                ].map((item, idx) => (
                  <li key={idx}>
                    <a href={item.href} className="text-[#000000] text-[15px] hover:text-[#4a4a4a] transition-colors">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 5: Useful links & Social Media */}
            <div className="lg:col-span-2 col-span-1">
              <h3 className="text-[#000000] text-[18px] font-bold mb-6">Useful links</h3>
              <ul className="list-items space-y-3 mb-8">
                {[
                  { label: "Affiliate program", href: "/affiliate" },
                  { label: "Contact us", href: "/contact" },
                  { label: "Whitelabel", href: "/whitelabel" },
                  { label: "Customer Stories", href: "/customer-stories" },
                  { label: "Cover Letter Templates", href: "/cover-letter-templates" },
                  { label: "CV Templates", href: "/cv-templates" },
                  { label: "Student Discount", href: "/students" },
                  { label: "Marketing Jobs", href: "/marketing-jobs" },
                  { label: "Data Analyst Jobs", href: "/data-analyst" }
                ].map((item, idx) => (
                  <li key={idx}>
                    <a href={item.href} className="text-[#000000] text-[15px] hover:text-[#4a4a4a] transition-colors">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="social-links mt-8">
                <div className="flex flex-wrap gap-4 items-center">
                  <a href="https://www.linkedin.com/company/13071575/" aria-label="LinkedIn" className="text-[#000000] hover:opacity-70 transition-opacity">
                    <Linkedin size={20} fill="currentColor" strokeWidth={0} />
                  </a>
                  <a href="https://www.facebook.com/Loopmycv" aria-label="Facebook" className="text-[#000000] hover:opacity-70 transition-opacity">
                    <Facebook size={20} fill="currentColor" strokeWidth={0} />
                  </a>
                  <a href="https://instagram.com/loopcv_" aria-label="Instagram" className="text-[#000000] hover:opacity-70 transition-opacity">
                    <Instagram size={20} />
                  </a>
                  <a href="https://twitter.com/loopcv" aria-label="Twitter" className="text-[#000000] hover:opacity-70 transition-opacity">
                    <Twitter size={20} fill="currentColor" strokeWidth={0} />
                  </a>
                  <a href="https://discord.gg/WVK23svY" aria-label="Discord" className="text-[#000000] hover:opacity-70 transition-opacity">
                    <Send size={20} />
                  </a>
                  <a href="https://www.youtube.com/@loopcv8823" aria-label="Youtube" className="text-[#000000] hover:opacity-70 transition-opacity">
                    <Youtube size={20} />
                  </a>
                  <a href="https://www.tiktok.com/@loopcv_" aria-label="Tiktok" className="text-[#000000] hover:opacity-70 transition-opacity">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.06-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.03 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.9-.32-1.98-.23-2.81.31-.75.42-1.24 1.25-1.33 2.1-.1.7.1 1.41.53 1.97.41.53 1.03.88 1.69.95.78.1 1.57-.1 2.21-.56.59-.44.96-1.12 1.02-1.85.04-3.04.03-6.08.03-9.12z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;