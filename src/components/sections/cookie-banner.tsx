"use client";

import React, { useState, useEffect } from "react";

/**
 * CookieBanner component
 * A floating cookie consent banner positioned at the bottom left.
 * Styles are derived from the computed styles and the global design system.
 */
const CookieBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if the user has already interacted with the cookie banner
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      // Small delay to simulate the original site's loading behavior
      const timer = setTimeout(() => setIsVisible(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleDecline = () => {
    localStorage.setItem("cookie-consent", "declined");
    setIsVisible(false);
  };

  const handleAccept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div
      id="cookie-banner"
      className="fixed bottom-8 left-8 z-[9999] max-w-[440px] w-full animate-in fade-in slide-in-from-bottom-4 duration-500"
    >
      <div 
        className="bg-white rounded-[10px] p-6 shadow-[0_10px_30px_rgba(0,0,0,0.1)] border border-[#e5e5e5]"
        style={{
          boxSizing: "border-box",
          fontFamily: "var(--font-sans)",
        }}
      >
        <div className="text-[13px] leading-[1.6] text-[#4a5568] mb-5">
          We use cookies to ensure you get the best experience on our website.{" "}
          <a
            href="https://cookiesandyou.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#000000] font-semibold underline hover:text-[#4a5568] transition-colors"
          >
            Learn More...
          </a>
        </div>
        
        <div className="flex gap-3">
          <button
            onClick={handleDecline}
            className="flex-1 px-5 py-[10px] text-[13px] font-bold text-[#e74c3c] bg-[#f8f9fa] border border-transparent rounded-[4px] hover:bg-[#ffebeb] transition-all duration-300 cursor-pointer"
          >
            Opt Out
          </button>
          
          <button
            onClick={handleAccept}
            className="flex-1 px-5 py-[10px] text-[13px] font-bold text-[#2d8659] bg-[#f8f9fa] border border-transparent rounded-[4px] hover:bg-[#e6f4ea] transition-all duration-300 cursor-pointer"
          >
            Got It!
          </button>
        </div>
      </div>
      
      {/* Visual Decoration: Bottom accent line matches the original's subtle details */}
      <div className="absolute -bottom-[2px] left-1/2 -translate-x-1/2 w-1/4 h-[4px] bg-black/5 rounded-full blur-sm" />
    </div>
  );
};

export default CookieBanner;