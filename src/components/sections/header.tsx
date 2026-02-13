"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronDown, Globe, Menu, X } from "lucide-react";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const navigation = {
    individuals: {
      label: "Individuals",
      links: [
        { name: "Jobseekers", href: "/jobseekers" },
        { name: "Freelancers", href: "/freelancers" },
        { name: "Interns", href: "/interns" },
      ],
    },
    businesses: {
      label: "Businesses",
      links: [
        { name: "Bootcamps", href: "/bootcamps" },
        { name: "Outplacement", href: "/outplacement" },
        { name: "Universities", href: "/universities" },
        { name: "Whitelabel", href: "/whitelabel" },
        { name: "Recruiters", href: "/recruiter" },
        { name: "Agencies", href: "/foragencies" },
        { name: "Affiliates", href: "/affiliate" },
        { name: "Career Advisors", href: "/career-advisors" },
        { name: "Resume Writers", href: "/resume-writers" },
        { name: "Developers (API)", href: "/developers" },
        { name: "Internal Reshuffle", href: "/internal-reshuffle" },
        { name: "Resume Parsing", href: "/resume-parsing" },
        { name: "Lead Scoring", href: "/lead-scoring" },
        { name: "Companies Hiring", href: "/companies-hiring" },
        { name: "Reverse Recruiting", href: "/reverse-recruiting" },
        { name: "Staff Augmentation", href: "/staff-augmentation" },
      ],
    },
    features: {
      label: "Features",
      links: [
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
        { name: "AI CV Builder", href: "/ai-cv-builder" },
        { name: "AI Mock Interview", href: "/ai-mock-interview" },
      ],
    },
  };

  const languages = [
    "Dutch", "French", "German", "Greek", "Hindi", "Italian", 
    "Portuguese", "Spanish", "Turkish", "Swedish", "Polish", 
    "Russian", "Japanese", "Mandarin Chinese", "Korean"
  ];

  const toggleDropdown = (key: string) => {
    if (activeDropdown === key) setActiveDropdown(null);
    else setActiveDropdown(key);
  };

  return (
    <header className="sticky top-0 z-[1000] w-full bg-white border-b border-[#e5e5e5]">
      <nav className="container mx-auto px-6 h-[80px] flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <a href="/" className="flex items-center">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-loopcv-pro/assets/images/loopcv-new-logo-navbar-1.png"
              alt="LoopCV logo"
              width={150}
              height={40}
              priority
              className="object-contain"
            />
          </a>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-8 flex-1 justify-center">
          {Object.entries(navigation).map(([key, section]) => (
            <li key={key} className="relative group py-6">
              <button className="flex items-center gap-1 text-[15px] font-medium text-black hover:text-[#4a5568] transition-colors">
                {section.label}
              </button>
              <div className="invisible group-hover:visible opacity-0 group-hover:opacity-100 absolute top-full left-0 mt-0 w-max min-w-[200px] bg-white border border-[#e5e5e5] shadow-lg rounded-sm transition-all duration-200 z-[1001] p-2">
                <div className={`grid ${key === 'businesses' || key === 'features' ? 'grid-cols-2 w-[400px]' : 'grid-cols-1'}`}>
                  {section.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="block px-4 py-2 text-[14px] text-black hover:bg-[#f7f7f7] hover:text-[#4a5568] transition-colors rounded-sm"
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
              </div>
            </li>
          ))}
          <li>
            <a href="/pricing" className="text-[15px] font-medium text-black hover:text-[#4a5568] transition-colors">
              Pricing
            </a>
          </li>
          <li>
            <a href="https://blog.loopcv.pro" className="text-[15px] font-medium text-black hover:text-[#4a5568] transition-colors">
              Blog
            </a>
          </li>
          <li>
            <a href="/help" className="text-[15px] font-medium text-black hover:text-[#4a5568] transition-colors">
              Faq
            </a>
          </li>
        </ul>

        {/* Auth & CTA */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2">
            <a
              href="https://app.loopcv.pro/signup"
              className="bg-black text-white px-6 py-[10px] rounded-[4px] font-semibold text-[14px] hover:opacity-90 transition-opacity"
            >
              Get Started
            </a>
            <a
              href="https://app.loopcv.pro/login"
              className="px-5 py-[10px] text-black bg-transparent border border-transparent font-semibold text-[14px] hover:bg-gray-50 transition-colors"
            >
              Sign in
            </a>
          </div>

          {/* Language Switcher */}
          <div className="hidden md:block relative group ml-2">
            <button className="p-2 text-black hover:bg-gray-100 rounded-full transition-colors">
              <Globe size={20} />
            </button>
            <div className="invisible group-hover:visible opacity-0 group-hover:opacity-100 absolute top-full right-0 mt-0 w-[180px] bg-white border border-[#e5e5e5] shadow-xl rounded-sm transition-all duration-200 z-[1001] max-h-[400px] overflow-y-auto p-1">
              {languages.map((lang) => (
                <a
                  key={lang}
                  href={`/${lang.toLowerCase().substring(0, 2)}/404`}
                  className="block px-4 py-2 text-[14px] text-black hover:bg-[#f7f7f7] transition-colors"
                >
                  {lang}
                </a>
              ))}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden p-2 text-black"
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[2000] lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-[280px] sm:w-[320px] bg-white shadow-xl flex flex-col overflow-y-auto">
            <div className="p-6 flex justify-end">
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-black">
                <X size={28} />
              </button>
            </div>
            
            <ul className="flex flex-col px-6 pb-12 gap-4">
              {Object.entries(navigation).map(([key, section]) => (
                <li key={key}>
                  <button 
                    onClick={() => toggleDropdown(key)}
                    className="flex items-center justify-between w-full text-[18px] font-bold py-2 border-b border-[#eee]"
                  >
                    {section.label}
                    <ChevronDown size={20} className={`transition-transform duration-200 ${activeDropdown === key ? 'rotate-180' : ''}`} />
                  </button>
                  {activeDropdown === key && (
                    <ul className="mt-2 pl-4 border-l-2 border-[#eee] flex flex-col gap-2">
                      {section.links.map((link) => (
                        <li key={link.href}>
                          <a href={link.href} className="block py-2 text-[15px] text-[#4a5568]">{link.name}</a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
              <li><a href="/pricing" className="block text-[18px] font-bold py-2 border-b border-[#eee]">Pricing</a></li>
              <li><a href="https://blog.loopcv.pro" className="block text-[18px] font-bold py-2 border-b border-[#eee]">Blog</a></li>
              <li><a href="/help" className="block text-[18px] font-bold py-2 border-b border-[#eee]">Faq</a></li>
              <li><a href="/contact" className="block text-[18px] font-bold py-2 border-b border-[#eee]">Contact</a></li>
              
              <div className="mt-6 flex flex-col gap-3">
                <a 
                  href="https://app.loopcv.pro/login" 
                  className="w-full text-center py-3 border border-black rounded-[4px] font-bold"
                >
                  Sign in
                </a>
                <a 
                  href="https://app.loopcv.pro/signup" 
                  className="w-full text-center py-3 bg-black text-white rounded-[4px] font-bold"
                >
                  Sign up
                </a>
              </div>

              <li className="mt-4">
                <button 
                  onClick={() => toggleDropdown('lang')}
                  className="flex items-center justify-between w-full text-[18px] font-bold py-2"
                >
                  <Globe size={20} />
                  <ChevronDown size={20} className={`transition-transform duration-200 ${activeDropdown === 'lang' ? 'rotate-180' : ''}`} />
                </button>
                {activeDropdown === 'lang' && (
                  <ul className="mt-2 pl-4 border-l-2 border-[#eee] grid grid-cols-2 gap-2">
                    {languages.map((lang) => (
                      <li key={lang}>
                        <a href={`/${lang.toLowerCase().substring(0, 2)}/404`} className="block py-2 text-[14px] text-[#4a5568]">{lang}</a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            </ul>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;