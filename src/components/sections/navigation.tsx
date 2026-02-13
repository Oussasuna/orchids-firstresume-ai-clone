"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronDown, Globe, Menu, X } from "lucide-react";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = {
    individuals: [
      { name: "Jobseekers", href: "/jobseekers" },
      { name: "Freelancers", href: "/freelancers" },
      { name: "Interns", href: "/interns" },
    ],
    businesses: [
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
    ],
    features: [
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
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-sm py-2" : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-6 max-w-[1140px]">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="flex items-center mr-8">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-loopcv-pro/assets/images/loopcv-new-logo-navbar-1.png"
                alt="LoopCV logo"
                width={150}
                height={40}
                className="h-auto w-[150px]"
                priority
              />
            </a>

            {/* Desktop Menu */}
            <ul className="hidden lg:flex items-center space-x-6">
              {/* Individuals Dropdown */}
              <li
                className="relative group"
                onMouseEnter={() => setActiveDropdown("individuals")}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <div className="flex items-center cursor-pointer py-2 nav-link font-medium text-[15px] hover:text-gray-500 transition-colors">
                  Individuals
                  <ChevronDown className="ml-1 w-4 h-4" />
                </div>
                {activeDropdown === "individuals" && (
                  <div className="absolute top-full left-0 w-48 bg-white border border-gray-100 rounded-md shadow-lg py-2 mt-0 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    {menuItems.individuals.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-black transition-colors"
                      >
                        {item.name}
                      </a>
                    ))}
                  </div>
                )}
              </li>

              {/* Businesses Dropdown */}
              <li
                className="relative group"
                onMouseEnter={() => setActiveDropdown("businesses")}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <div className="flex items-center cursor-pointer py-2 nav-link font-medium text-[15px] hover:text-gray-500 transition-colors">
                  Businesses
                  <ChevronDown className="ml-1 w-4 h-4" />
                </div>
                {activeDropdown === "businesses" && (
                  <div className="absolute top-full left-0 w-56 bg-white border border-gray-100 rounded-md shadow-lg py-2 mt-0 z-50 grid grid-cols-1 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="max-h-[70vh] overflow-y-auto">
                      {menuItems.businesses.map((item) => (
                        <a
                          key={item.href}
                          href={item.href}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-black transition-colors"
                        >
                          {item.name}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </li>

              {/* Features Dropdown */}
              <li
                className="relative group"
                onMouseEnter={() => setActiveDropdown("features")}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <div className="flex items-center cursor-pointer py-2 nav-link font-medium text-[15px] hover:text-gray-500 transition-colors">
                  Features
                  <ChevronDown className="ml-1 w-4 h-4" />
                </div>
                {activeDropdown === "features" && (
                  <div className="absolute top-full left-0 w-64 bg-white border border-gray-100 rounded-md shadow-lg py-2 mt-0 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="max-h-[70vh] overflow-y-auto">
                      {menuItems.features.map((item) => (
                        <a
                          key={item.href}
                          href={item.href}
                          className={`block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-black transition-colors ${
                            item.name === "AI CV Checker" ? "font-bold" : ""
                          }`}
                        >
                          {item.name}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </li>

              <li>
                <a href="/pricing" className="nav-link font-medium text-[15px] hover:text-gray-500 transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a
                  href="https://blog.loopcv.pro"
                  className="nav-link font-medium text-[15px] hover:text-gray-500 transition-colors"
                >
                  Blog
                </a>
              </li>
              <li>
                <a href="/help" className="nav-link font-medium text-[15px] hover:text-gray-500 transition-colors">
                  Faq
                </a>
              </li>
            </ul>
          </div>

          {/* Right Section CTAs */}
          <div className="flex items-center space-x-4">
            <div className="hidden lg:flex items-center space-x-3">
              <a
                href="https://app.loopcv.pro/signup"
                className="btn-primary whitespace-nowrap px-6 py-[10px] text-[16px] rounded-[4px] font-semibold"
              >
                Get Started
              </a>
              <a
                href="https://app.loopcv.pro/login"
                className="text-[16px] font-medium px-4 py-2 hover:bg-gray-50 rounded-md transition-colors"
              >
                Sign in
              </a>
              <button className="flex items-center justify-center w-10 h-10 hover:bg-gray-100 rounded-full transition-colors">
                <Globe className="w-5 h-5 text-gray-700" />
              </button>
            </div>

            {/* Mobile Toggle */}
            <button
              className="lg:hidden p-2 text-gray-600 hover:text-black transition-colors"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="w-8 h-8" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-white flex flex-col">
          <div className="container mx-auto px-6 py-4 flex items-center justify-between border-bottom border-gray-100">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-loopcv-pro/assets/images/loopcv-new-logo-navbar-1.png"
              alt="LoopCV logo"
              width={150}
              height={40}
              className="h-auto w-[150px]"
            />
            <button className="p-2" onClick={() => setMobileMenuOpen(false)}>
              <X className="w-8 h-8 text-gray-600" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-6 py-8">
            <ul className="space-y-6">
              <li>
                <div className="text-[20px] font-bold mb-4">Individuals</div>
                <ul className="pl-4 space-y-4">
                  {menuItems.individuals.map((item) => (
                    <li key={item.href}>
                      <a href={item.href} className="text-[16px] text-gray-700">
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
              <li>
                <div className="text-[20px] font-bold mb-4">Businesses</div>
                <ul className="pl-4 space-y-4">
                  {menuItems.businesses.slice(0, 5).map((item) => (
                    <li key={item.href}>
                      <a href={item.href} className="text-[16px] text-gray-700">
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
              <li>
                <div className="text-[20px] font-bold mb-4">Features</div>
                <ul className="pl-4 space-y-4">
                  {menuItems.features.slice(0, 5).map((item) => (
                    <li key={item.href}>
                      <a href={item.href} className="text-[16px] text-gray-700">
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
              <li>
                <a href="/pricing" className="text-[20px] font-bold">
                  Pricing
                </a>
              </li>
              <li>
                <a href="https://blog.loopcv.pro" className="text-[20px] font-bold">
                  Blog
                </a>
              </li>
              <li>
                <a href="/help" className="text-[20px] font-bold">
                  Faq
                </a>
              </li>
            </ul>
            <div className="mt-12 space-y-4 pb-12">
              <a
                href="https://app.loopcv.pro/signup"
                className="btn-primary w-full py-4 text-[18px] rounded-[4px] text-center block"
              >
                Sign up
              </a>
              <a
                href="https://app.loopcv.pro/login"
                className="w-full py-4 text-[18px] font-semibold text-center block border border-gray-200 rounded-[4px]"
              >
                Sign in
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;