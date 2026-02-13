import React from 'react';
import { List } from 'lucide-react';

const HowItWorks = () => {
  return (
    <section className="py-[80px] md:py-[100px] bg-white overflow-hidden">
      <div className="container px-[15px] mx-auto max-w-[1140px]">
        <div className="flex flex-wrap items-center">
          {/* Left Column - Steps */}
          <div className="w-full lg:w-7/12 mb-12 lg:mb-0">
            <div className="pr-0 lg:pr-12">
              <h5 className="text-[16px] font-semibold text-[#4a4a4a] mb-4">
                Not sure how to mass-answer job application questions? Check below
              </h5>
              <h2 className="text-[36px] font-bold text-black leading-[1.2] mb-10 tracking-tight">
                Use Artificial Intelligence to answer any question
              </h2>
              
              <ol className="list-none p-0 m-0 space-y-8 mb-10">
                <li className="flex items-start group">
                  <div className="flex flex-col mr-[20px] shrink-0">
                    <span className="text-[14px] font-bold text-[#b8c2cc] border-b border-[#b8c2cc] pb-[2px] mb-1">01</span>
                  </div>
                  <span className="text-[17px] text-[#4a4a4a] leading-[1.6]">
                    1) Click the button that automatically fills the input with our AI generated answer
                  </span>
                </li>
                <li className="flex items-start group">
                  <div className="flex flex-col mr-[20px] shrink-0">
                    <span className="text-[14px] font-bold text-[#b8c2cc] border-b border-[#b8c2cc] pb-[2px] mb-1">02</span>
                  </div>
                  <span className="text-[17px] text-[#4a4a4a] leading-[1.6]">
                    2) In the background Loopcv will search your previous questions and answers as well as your CV/Resume
                  </span>
                </li>
                <li className="flex items-start group">
                  <div className="flex flex-col mr-[20px] shrink-0">
                    <span className="text-[14px] font-bold text-[#b8c2cc] border-b border-[#b8c2cc] pb-[2px] mb-1">03</span>
                  </div>
                  <span className="text-[17px] text-[#4a4a4a] leading-[1.6]">
                    3) With a single click you can answer the question and submit the job application
                  </span>
                </li>
              </ol>

              <a 
                href="https://app.loopcv.pro/signup" 
                className="inline-flex items-center justify-center px-6 py-3 border border-black rounded-[4px] text-[15px] font-semibold text-black bg-transparent hover:bg-black/5 transition-colors duration-200"
              >
                Start today
              </a>
            </div>
          </div>

          {/* Right Column - Floating Card */}
          <div className="w-full lg:w-5/12 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[420px]">
              <div 
                className="bg-white p-8 md:p-10 rounded-[12px] shadow-[0_10px_30px_rgba(0,0,0,0.08)] transform lg:translate-x-4"
              >
                <div className="mb-6">
                  <List size={32} strokeWidth={2.5} className="text-black" />
                </div>
                <h3 className="text-[22px] font-bold text-black mb-4 leading-tight">
                  Tired of answering the same questions?
                </h3>
                <p className="text-[16px] text-[#4a4a4a] leading-[1.7] mb-0">
                  Use our innovative technology to automatically answer questions based on your experience and previous questions. This way you will be able to submit more job applications and get your next interview super fast!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;