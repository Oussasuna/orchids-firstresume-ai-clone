import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Globe, ChevronDown, Menu, X } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    {
      title: "Individuals",
      items: ["Jobseekers", "Freelancers", "Interns"],
    },
    {
      title: "Businesses",
      items: [
        "Bootcamps",
        "Outplacement",
        "Universities",
        "Whitelabel",
        "Recruiters",
        "Agencies",
        "Affiliates",
        "Career Advisors",
        "Resume Writers",
        "Developers (API)",
        "Internal Reshuffle",
        "Resume Parsing",
        "Lead Scoring",
        "Companies Hiring",
        "Reverse Recruiting",
        "Staff Augmentation",
      ],
    },
    {
      title: "Features",
      items: [
        "Auto apply",
        "One click apply",
        "Job Application Tracker",
        "Dynamic Emails",
        "CV Improvements",
        "Exclude Companies",
        "Job Posting Aggregator",
        "Job Matching",
        "Job Filtering",
        "Email Finder",
        "LinkedIn Apply Extension",
        "AI Question Answering",
        "AI CV Checker",
        "AI CV Builder",
        "AI Mock Interview",
      ],
    },
  ];

  const languages = [
    "Dutch", "French", "German", "Greek", "Hindi", "Italian", "Portuguese",
    "Spanish", "Turkish", "Swedish", "Polish", "Russian", "Japanese",
    "Mandarin Chinese", "Korean"
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-[1000] bg-white transition-all duration-300 ${scrolled ? 'shadow-md py-2' : 'py-4'}`}>
      <div className="container mx-auto px-[30px] max-w-[1200px]">
        <nav className="flex items-center justify-between">
          {/* Logo & Main Nav */}
          <div className="flex items-center gap-10">
            <a href="/" className="flex items-center shrink-0">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-loopcv-pro/assets/images/loopcv-new-logo-navbar-1.png"
                alt="LoopCV logo"
                width={150}
                height={40}
                className="h-auto w-[150px]"
                priority
              />
            </a>

            {/* Desktop Navigation */}
            <ul className="hidden lg:flex items-center space-x-6">
              {navLinks.map((link) => (
                <li key={link.title} className="group relative">
                  <button className="nav-link flex items-center gap-1 py-2 cursor-pointer outline-none">
                    {link.title}
                    <ChevronDown size={14} className="transition-transform group-hover:rotate-180" />
                  </button>
                  <div className="invisible group-hover:visible opacity-0 group-hover:opacity-100 absolute left-0 top-full pt-2 transition-all duration-200">
                    <ul className={`bg-white border border-[#DFE6ED] rounded-lg shadow-xl p-4 min-w-[220px] ${link.title === 'Businesses' || link.title === 'Features' ? 'grid grid-cols-2 gap-x-6 w-[400px]' : ''}`}>
                      {link.items.map((item) => (
                        <li key={item}>
                          <a
                            href={`/${item.toLowerCase().replace(/\s+/g, "-")}`}
                            className="block py-2 text-[14px] text-[#4A4A4A] hover:text-[#2D74FF] transition-colors whitespace-nowrap"
                          >
                            {item}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
              <li><a href="/pricing" className="nav-link">Pricing</a></li>
              <li><a href="https://blog.loopcv.pro" className="nav-link">Blog</a></li>
              <li><a href="/help" className="nav-link">Faq</a></li>
            </ul>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2">
              <a
                href="https://app.loopcv.pro/signup"
                className="btn-primary"
                style={{ borderRadius: '5px', padding: '10px 20px', fontSize: '15px' }}
              >
                Get Started
              </a>
              <a
                href="https://app.loopcv.pro/login"
                className="px-5 py-2 text-[15px] font-medium hover:bg-gray-100 rounded-[5px] transition-colors"
              >
                Sign in
              </a>
            </div>

            {/* Language Switcher */}
            <div className="hidden md:block group relative">
              <button className="p-2 text-foreground hover:text-[#2D74FF] transition-colors">
                <Globe size={20} />
              </button>
              <div className="invisible group-hover:visible opacity-0 group-hover:opacity-100 absolute right-0 top-full pt-2 transition-all duration-200">
                <ul className="bg-white border border-[#DFE6ED] rounded-lg shadow-xl py-2 min-w-[180px] max-h-[300px] overflow-y-auto">
                  {languages.map((lang) => (
                    <li key={lang}>
                      <a href={`/${lang.toLowerCase().substring(0,2)}`} className="block px-4 py-2 text-[14px] hover:bg-gray-50 hover:text-[#2D74FF]">
                        {lang}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Mobile Toggle */}
            <button
              className="lg:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[70px] bg-white z-[999] overflow-y-auto border-t border-border">
          <div className="container mx-auto px-[30px] py-6 space-y-4">
            {navLinks.map((link) => (
              <div key={link.title} className="space-y-2">
                <div className="font-bold text-black border-b border-border pb-1 mb-2 capitalize">{link.title}</div>
                <div className="grid grid-cols-2 gap-2">
                  {link.items.map((item) => (
                    <a key={item} href={`/${item.toLowerCase().replace(/\s+/g, "-")}`} className="text-[15px] text-[#4A4A4A] py-1">
                      {item}
                    </a>
                  ))}
                </div>
              </div>
            ))}
            <div className="space-y-2 pt-4 border-t border-border">
              <a href="/pricing" className="block text-[15px] font-bold">Pricing</a>
              <a href="https://blog.loopcv.pro" className="block text-[15px] font-bold">Blog</a>
              <a href="/help" className="block text-[15px] font-bold">Faq</a>
            </div>
            <div className="flex flex-col gap-3 pt-6">
              <a href="https://app.loopcv.pro/signup" className="btn-primary w-full py-3">Get Started</a>
              <a href="https://app.loopcv.pro/login" className="text-center py-3 font-medium border border-border rounded-[5px]">Sign in</a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;