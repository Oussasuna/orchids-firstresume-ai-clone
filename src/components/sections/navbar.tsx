"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronDown, Menu, X } from "lucide-react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const logoAsset = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/images/68b9090815615209acfcecb0_Firstresume_20Logo_20with-1.png";
  const twitterIcon = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/images/67174bb23e82a55c540728a0_twitter-2.avif";
  const instagramIcon = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/images/67174bc389304f4be072fe4e_instagram-3.avif";
  const discordIcon = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/images/67174bb2c0a7cbe6e618638e_discord-4.avif";

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] transition-all duration-300">
      <div className="max-w-[1400px] mx-auto pt-2 px-4 md:px-6">
        <div 
          className={`flex items-center justify-between h-[64px] px-6 md:px-10 rounded-full transition-all duration-300 ${
            scrolled 
            ? "bg-white/90 backdrop-blur-md shadow-[0_2px_20px_0_rgba(0,0,0,0.1)] py-2 border border-white/50" 
            : "bg-white shadow-[0_4px_20px_rgba(0,0,0,0.05)] py-2"
          }`}
        >
          {/* Logo */}
          <a href="/" className="relative h-[43px] w-[172px] flex-shrink-0">
            <Image 
              src={logoAsset} 
              alt="FirstResume Logo" 
              fill
              className="object-contain"
              priority
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            <a 
              href="/academia" 
              className="px-4 py-2 text-[14px] font-medium text-brand-black hover:text-accent transition-colors"
            >
              For Universities
            </a>

            {/* Features Dropdown */}
            <div className="relative group">
              <button className="flex items-center px-4 py-2 text-[14px] font-medium text-brand-black group-hover:text-accent transition-colors">
                Features
                <ChevronDown className="ml-1 w-4 h-4 transition-transform group-hover:rotate-180" />
              </button>
              <div className="absolute left-1/2 -translate-x-1/2 top-full hidden group-hover:block pt-2">
                <div className="bg-white rounded-[12px] shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-border p-4 w-[520px] animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="grid grid-cols-2 gap-x-4">
                    <div className="flex flex-col">
                      <a href="/features/auto-apply" className="block px-3 py-2 text-[13px] hover:bg-[#F5F7FA] rounded-md transition-colors">Auto Apply</a>
                      <a href="/features/one-click-apply" className="block px-3 py-2 text-[13px] hover:bg-[#F5F7FA] rounded-md transition-colors">One Click Apply</a>
                      <a href="/features/job-application-tracker" className="block px-3 py-2 text-[13px] hover:bg-[#F5F7FA] rounded-md transition-colors">Job Application Tracker</a>
                      <a href="/features/dynamic-emails" className="block px-3 py-2 text-[13px] hover:bg-[#F5F7FA] rounded-md transition-colors">Dynamic Emails</a>
                      <a href="/features/cv-improvements" className="block px-3 py-2 text-[13px] hover:bg-[#F5F7FA] rounded-md transition-colors">CV Improvements</a>
                      <a href="/features/exclude-companies" className="block px-3 py-2 text-[13px] hover:bg-[#F5F7FA] rounded-md transition-colors">Exclude Companies</a>
                      <a href="/features/job-aggregator" className="block px-3 py-2 text-[13px] hover:bg-[#F5F7FA] rounded-md transition-colors">Job Posting Aggregator</a>
                      <a href="/features/job-matching" className="block px-3 py-2 text-[13px] hover:bg-[#F5F7FA] rounded-md transition-colors">Job Matching</a>
                    </div>
                    <div className="flex flex-col">
                      <a href="/features/job-filtering" className="block px-3 py-2 text-[13px] hover:bg-[#F5F7FA] rounded-md transition-colors">Job Filtering</a>
                      <a href="/features/email-finder" className="block px-3 py-2 text-[13px] hover:bg-[#F5F7FA] rounded-md transition-colors">Email Finder</a>
                      <a href="/features/linkedin-auto-apply" className="block px-3 py-2 text-[13px] hover:bg-[#F5F7FA] rounded-md transition-colors">LinkedIn Apply Extension</a>
                      <a href="/features/ai-question-answering" className="block px-3 py-2 text-[13px] hover:bg-[#F5F7FA] rounded-md transition-colors">AI Question Answering</a>
                      <a href="/features/ai-cv-checker" className="block px-3 py-2 text-[13px] hover:bg-[#F5F7FA] rounded-md transition-colors">AI CV Checker</a>
                      <a href="/features/ai-cv-builder" className="block px-3 py-2 text-[13px] hover:bg-[#F5F7FA] rounded-md transition-colors">AI CV Builder</a>
                      <a href="/features/ai-cover-letter-generator" className="block px-3 py-2 text-[13px] hover:bg-[#F5F7FA] rounded-md transition-colors">AI Cover Letter Generator</a>
                      <a href="/features/ai-mock-interview" className="block px-3 py-2 text-[13px] hover:bg-[#F5F7FA] rounded-md transition-colors">AI Mock Interview</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Resources Dropdown */}
            <div className="relative group">
              <button className="flex items-center px-4 py-2 text-[14px] font-medium text-brand-black group-hover:text-accent transition-colors">
                Resources
                <ChevronDown className="ml-1 w-4 h-4 transition-transform group-hover:rotate-180" />
              </button>
              <div className="absolute left-0 top-full hidden group-hover:block pt-2">
                <div className="bg-white rounded-[12px] shadow-soft border border-border p-2 w-[280px] animate-in fade-in slide-in-from-top-2 duration-200">
                  <a href="/about" className="block px-4 py-2 text-[14px] hover:bg-muted rounded-md transition-colors">About</a>
                  <a href="/blog" className="block px-4 py-2 text-[14px] hover:bg-muted rounded-md transition-colors">Blog</a>
                  <a href="https://www.firstresume.ai/post/ultimate-job-hunt-guide-and-checklist" className="block px-4 py-2 text-[14px] hover:bg-muted rounded-md transition-colors">Ultimate Job Hunt Guide</a>
                  <a href="/glossary" className="block px-4 py-2 text-[14px] hover:bg-muted rounded-md transition-colors">Career Glossary</a>
                  <a href="/question-bank" className="block px-4 py-2 text-[14px] hover:bg-muted rounded-md transition-colors">Interview Question Bank</a>
                </div>
              </div>
            </div>

            <a 
              href="/pricing" 
              className="px-4 py-2 text-[14px] font-medium text-brand-black hover:text-accent transition-colors"
            >
              Pricing
            </a>

            {/* Communities Dropdown */}
            <div className="relative group">
              <button className="flex items-center px-4 py-2 text-[14px] font-medium text-brand-black group-hover:text-accent transition-colors">
                Join our communities
                <ChevronDown className="ml-1 w-4 h-4 transition-transform group-hover:rotate-180" />
              </button>
              <div className="absolute right-0 top-full hidden group-hover:block pt-2">
                <div className="bg-white rounded-[12px] shadow-soft border border-border p-4 w-auto flex items-center justify-center space-x-4 animate-in fade-in slide-in-from-top-2 duration-200">
                  <a href="https://x.com/firstresumeai" className="hover:opacity-80 transition-opacity">
                    <Image src={twitterIcon} alt="Twitter" width={32} height={32} />
                  </a>
                  <a href="https://www.instagram.com/firstresume_ai/" className="hover:opacity-80 transition-opacity">
                    <Image src={instagramIcon} alt="Instagram" width={32} height={32} />
                  </a>
                  <a href="https://discord.gg/FXkNtWPG3B" className="hover:opacity-80 transition-opacity">
                    <Image src={discordIcon} alt="Discord" width={32} height={32} />
                  </a>
                </div>
              </div>
            </div>
          </nav>

          {/* CTAs */}
          <div className="flex items-center space-x-4">
            <a 
              href="https://app.firstresume.ai" 
              className="hidden md:flex bg-primary text-primary-foreground text-[16px] font-semibold px-8 h-[44px] items-center justify-center rounded-full hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              Get Started
            </a>

            {/* Mobile Menu Toggle */}
            <button 
              className="lg:hidden p-2 text-brand-black"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[84px] bg-white z-[90] p-6 animate-in fade-in slide-in-from-bottom-4">
          <ul className="flex flex-col space-y-4 text-center">
            <li><a href="/academia" className="text-[18px] font-semibold block py-2" onClick={() => setIsMenuOpen(false)}>For Universities</a></li>
            <li><a href="/features/ai-resume-builder" className="text-[18px] font-semibold block py-2" onClick={() => setIsMenuOpen(false)}>Features</a></li>
            <li><a href="/pricing" className="text-[18px] font-semibold block py-2" onClick={() => setIsMenuOpen(false)}>Pricing</a></li>
            <li><a href="/blog" className="text-[18px] font-semibold block py-2" onClick={() => setIsMenuOpen(false)}>Blog</a></li>
            <li className="pt-6">
              <a 
                href="https://app.firstresume.ai" 
                className="bg-primary text-primary-foreground text-[18px] font-bold py-4 px-10 rounded-full inline-block w-full"
                onClick={() => setIsMenuOpen(false)}
              >
                Get Started
              </a>
            </li>
            <li className="pt-10 flex justify-center space-x-8">
              <a href="https://x.com/firstresumeai"><Image src={twitterIcon} alt="Twitter" width={40} height={40} /></a>
              <a href="https://www.instagram.com/firstresume_ai/"><Image src={instagramIcon} alt="Instagram" width={40} height={40} /></a>
              <a href="https://discord.gg/FXkNtWPG3B"><Image src={discordIcon} alt="Discord" width={40} height={40} /></a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;