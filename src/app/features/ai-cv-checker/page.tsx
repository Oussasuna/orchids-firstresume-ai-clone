import Link from "next/link";
import Image from "next/image";
import { List } from "lucide-react";

export default function AiCvCheckerPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* ─── Hero ─── */}
      <section className="relative overflow-hidden bg-white pt-[140px] pb-0">
        <div className="max-w-[1140px] mx-auto px-4 text-center">
          <h1 className="text-[32px] md:text-[48px] font-extrabold leading-[1.15] tracking-[-0.02em] text-black mb-6 max-w-[900px] mx-auto">
            Best AI CV checker to improve your resume with AI
          </h1>
          <p className="text-[16px] md:text-[18px] text-[#4a4a4a] leading-[1.6] max-w-[700px] mx-auto mb-8">
            Use our AI CV checker to improve your resume, make it ATS friendly and get more interviews.
          </p>
          <Link
            href="https://app.firstresume.ai"
            className="inline-flex items-center bg-black text-white px-6 py-3 rounded-[4px] font-semibold text-[15px] hover:opacity-85 transition-opacity mb-16"
          >
            Check your CV score with AI &rarr;
          </Link>

          {/* Product Screenshot */}
          <div className="relative flex justify-center w-full">
            <div className="absolute top-[40%] left-1/2 -translate-x-1/2 w-[90%] md:w-[70%] h-[70%] bg-[#f8f9fa] rounded-xl -z-10" />
            <div className="w-full max-w-[1000px] px-4">
              <div className="relative rounded-xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.08)] bg-white">
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-loopcv-pro/assets/images/cvChecker-2.webp"
                  alt="AI CV Checker dashboard"
                  width={1200}
                  height={800}
                  className="w-full h-auto object-cover rounded-xl"
                  priority
                />
              </div>
            </div>
          </div>
        </div>

        {/* Info Bar */}
        <div className="w-full max-w-[1140px] mx-auto mt-16 mb-8 px-4">
          <h3 className="text-center text-[20px] md:text-[24px] font-semibold text-black">
            Not sure if your CV is good? Use our AI Checker to find your weaknesses
          </h3>
        </div>
      </section>

      {/* ─── Feature Section: text LEFT, card RIGHT ─── */}
      <section className="py-[80px] md:py-[100px] bg-white">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="flex flex-wrap items-center">
            {/* Left Column */}
            <div className="w-full lg:w-7/12 mb-12 lg:mb-0 lg:pr-12">
              <h2 className="text-[28px] md:text-[36px] font-bold text-black leading-[1.2] mb-10">
                Use Our AI CV Checker For Free
              </h2>

              <ol className="list-none p-0 m-0 space-y-6 mb-10">
                {[
                  { num: "01", text: "Upload your CV (one or multiple versions of your resume) in our automated AI checker" },
                  { num: "02", text: "FirstResume will scan your CV and identify if it follows the best practices and if it is ATS friendly" },
                  { num: "03", text: "FirstResume will use AI to provide targeted recommendations for your resume to make it ATS friendly and get you interviews" },
                  { num: "04", text: "Once you finalize your CV and ensure that you have a high score in our AI CV Checker, set this CV as your default CV and start automating your job applications with AI" },
                ].map((item) => (
                  <li key={item.num} className="flex items-start">
                    <span className="text-[14px] font-bold text-[#cbd5e0] border-b-2 border-[#cbd5e0] pb-[2px] mr-5 shrink-0">
                      {item.num}
                    </span>
                    <span className="text-[18px] text-[#4a4a4a] leading-[1.6]">{item.text}</span>
                  </li>
                ))}
              </ol>

              <Link
                href="https://app.firstresume.ai"
                className="inline-flex items-center px-6 py-3 border border-[#6c757d] rounded-[4px] text-[16px] font-semibold text-[#6c757d] bg-transparent hover:bg-black/5 transition-colors"
              >
                Start today
              </Link>
            </div>

            {/* Right Column - Card */}
            <div className="w-full lg:w-5/12 flex justify-center lg:justify-end">
              <div className="w-full max-w-[420px] bg-white p-8 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-[#e9ecef]">
                <div className="mb-6">
                  <List size={32} strokeWidth={1.5} className="text-black" />
                </div>
                <h3 className="text-[22px] md:text-[24px] font-semibold text-black mb-4 leading-tight">
                  Tired of applying and getting ghosted?
                </h3>
                <p className="text-[16px] md:text-[18px] text-[#4a4a4a] leading-[1.6]">
                  Before sending a job application, make sure that your CV follows the best practices.
                  Your CV optimizer will scan your CV automatically! If its best practices and it makes
                  it scoring do not match, that&apos;s why we created this tool. To help you, you get
                  expert feedback for free so that you can get the best score of your Resume online
                  with a ratio of 6. Our CV Checker uses AI to scan your CV, give you targeted
                  recommendations and help you increase your resume score!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Steps heading ─── */}
      <section className="max-w-[1140px] mx-auto px-4 pb-6">
        <h2 className="text-[28px] md:text-[36px] font-bold text-black text-center">
          Check How Our AI CV Checker Works:
        </h2>
      </section>

      {/* ─── Step 1: text LEFT, screenshot RIGHT ─── */}
      <section className="py-[80px] md:py-[100px] bg-white">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="flex flex-wrap items-center">
            <div className="w-full lg:w-1/2 order-2 lg:order-1 mt-8 lg:mt-0 lg:pr-8">
              <h2 className="text-[28px] md:text-[36px] font-bold text-black leading-[1.3] mb-6">
                Upload Your CV With One Click
              </h2>
              <p className="text-[18px] text-[#4a4a4a] leading-[1.6]">
                Boost your job prospects by uploading your CV into our AI CV checker for instant, automated feedback and optimization.
              </p>
            </div>
            <div className="w-full lg:w-1/2 order-1 lg:order-2 mb-5 lg:mb-0">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-loopcv-pro/assets/images/cvchecker1-3.webp"
                alt="Upload your CV"
                width={540}
                height={334}
                className="w-full h-auto rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-[#e9ecef]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─── Step 2: screenshot LEFT, text RIGHT ─── */}
      <section className="py-[80px] md:py-[100px] bg-white">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="flex flex-wrap items-center">
            <div className="w-full lg:w-1/2 mb-5 lg:mb-0">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-loopcv-pro/assets/images/cvchecker2-4.webp"
                alt="Scan your CV with AI"
                width={540}
                height={360}
                className="w-full h-auto rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.08)]"
              />
            </div>
            <div className="w-full lg:w-1/2 lg:pl-8 mt-8 lg:mt-0">
              <h2 className="text-[28px] md:text-[36px] font-bold text-black leading-[1.3] mb-6">
                Scan Your CV With AI
              </h2>
              <p className="text-[18px] text-[#4a4a4a] leading-[1.6]">
                Let FirstResume AI CV checker analyze your resume, ensuring it checks best practices and is fully optimized for ATS compatibility.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Step 3: text LEFT, screenshot RIGHT ─── */}
      <section className="py-[80px] md:py-[100px] bg-white">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="flex flex-wrap items-center">
            <div className="w-full lg:w-1/2 order-2 lg:order-1 mt-8 lg:mt-0 lg:pr-8">
              <h2 className="text-[28px] md:text-[36px] font-bold text-black leading-[1.3] mb-6">
                AI Recommends, You Improve!
              </h2>
              <p className="text-[18px] text-[#4a4a4a] leading-[1.6]">
                FirstResume AI CV checker delivers targeted recommendations to optimize your resume for ATS compatibility and boost your chances of landing interviews.
              </p>
            </div>
            <div className="w-full lg:w-1/2 order-1 lg:order-2 mb-5 lg:mb-0">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-loopcv-pro/assets/images/cvchecker3-5.webp"
                alt="AI recommendations"
                width={550}
                height={380}
                className="w-full h-auto rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-[#e9ecef]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─── Step 4: screenshot LEFT, text RIGHT ─── */}
      <section className="py-[80px] md:py-[100px] bg-white">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="flex flex-wrap items-center">
            <div className="w-full lg:w-1/2 mb-5 lg:mb-0">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3cede011-02d0-436d-8d5d-66ecb52fb49b-loopcv-pro/assets/images/cvchecker4-6.webp"
                alt="Set as default your best resume"
                width={540}
                height={350}
                className="w-full h-auto rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.08)]"
              />
            </div>
            <div className="w-full lg:w-1/2 lg:pl-8 mt-8 lg:mt-0">
              <h2 className="text-[28px] md:text-[36px] font-bold text-black leading-[1.3] mb-6">
                Set Your Optimized CV As Default
              </h2>
              <p className="text-[18px] text-[#4a4a4a] leading-[1.6]">
                Once your CV is optimized and scores high in our AI CV checker, set it as your default and let AI streamline your job applications effortlessly!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Dark CTA Banner ─── */}
      <section className="bg-black py-[80px] md:py-[100px] text-center px-6">
        <h2 className="text-[28px] md:text-[36px] font-bold text-white mb-6 leading-[1.2]">
          Still Not Convinced? Start With Free Account!
        </h2>
        <p className="text-white/90 text-[18px] max-w-[800px] mx-auto mb-8 leading-[1.6]">
          FirstResume users get in average 50% more interviews and they spend 10 hours less per
          week. Start automating your job search today.
        </p>
        <Link
          href="https://app.firstresume.ai"
          className="inline-flex items-center bg-[#cbd5e0] text-black px-8 py-3 rounded-[4px] font-semibold text-[18px] hover:bg-white transition-colors mb-4"
        >
          Start Free Trial
        </Link>
        <p className="text-white/70 text-[14px] mt-2">No credit card required</p>
      </section>

      {/* ─── Final CTA ─── */}
      <section className="bg-[#e8ebf0] py-[80px] md:py-[100px] text-center px-6">
        <div className="w-[45px] h-[45px] rounded-full bg-[#97a3b3] flex items-center justify-center mx-auto mb-6">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m18 15-6-6-6 6" />
          </svg>
        </div>
        <h2 className="text-[28px] md:text-[36px] font-bold text-black mb-8 leading-[1.2]">
          FirstResume Helps You Find A Job Faster
        </h2>
        <Link
          href="https://app.firstresume.ai"
          className="inline-flex items-center bg-black text-white px-6 py-3 rounded-[4px] font-semibold text-[15px] hover:opacity-85 transition-opacity"
        >
          Get Started Now
        </Link>
      </section>
    </div>
  );
}
