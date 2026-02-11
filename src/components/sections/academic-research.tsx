import React from 'react';
import Image from 'next/image';
/**
 * AcademicResearchSection Component
 * 
 * Clones the "Backed by research. Built for youth" section with
 * pixel-perfect accuracy based on the provided design guidelines.
 */
export default function AcademicResearchSection() {
  return (
    <section className="py-[80px] md:py-[100px] bg-white">
      <div className="container mx-auto px-6 max-w-[1200px]">
        {/* Section Header */}
        <div className="mb-12">
          <p className="text-[14px] font-semibold text-[#0099FF] uppercase tracking-wide mb-3">
            Academic support
          </p>
          <h2 className="text-[42px] font-extrabold text-[#1A1A1A] leading-[1.2] tracking-tight mb-6">
            Backed by research. Built for youth.
          </h2>
          <p className="text-[18px] text-[#666666] leading-[1.6] max-w-[800px]">
            FirstResume makes sure its AI-driven approach to career development aligns with contemporary research on professional advancement and educational technology, with every feature designed with youth development in mind.
          </p>
        </div>

        {/* Profile Card Container */}
        <div className="bg-[#f9f9f7] rounded-[24px] p-8 md:p-10 flex flex-col md:flex-row items-start gap-8 shadow-sm">
          {/* Profile Image Column */}
          <div className="flex-shrink-0">
            <div className="relative w-[120px] h-[120px] rounded-full overflow-hidden border-2 border-white shadow-sm bg-white">
              {/* Using a profile placeholder from the context - as requested to prioritize assets if available */}
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/8d4b97f1-38d4-4ea8-b0d7-3811dc117c69-firstresume-ai/assets/images/6718cca0376447dc5a6284a9_FirstResume_pricing_graph-22.avif" 
                  alt="Dr. Sabrina Su"
                fill
                className="object-cover"
                sizes="120px"
              />
            </div>
          </div>

          {/* Profile Details Column */}
          <div className="flex-grow">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-[24px] font-extrabold text-[#1A1A1A]">
                Dr. Sabrina Su
              </h3>
              <a href="#" className="text-[#666666] hover:text-[#0099FF] transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-link">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                </svg>
              </a>
            </div>
            
            <p className="text-[16px] font-medium text-[#666666] mb-6">
              The Education University of Hong Kong
            </p>

            <div className="text-[16px] leading-[1.6] text-[#1A1A1A] space-y-4">
              <p>
                Dr. Sabrina Su holds a PhD in social work and applied psychology, with expertise in career research and practice, generative AI and youth research, and workplace well-being. She currently is an assistant professor in the Department of Social Sciences and Policy Studies in The Education University of Hong Kong.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}