import Link from "next/link";

function PlaceholderImg({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={`bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] border border-[#e5e5e5] overflow-hidden ${className}`}>
      <div className="w-full min-h-[200px] bg-gradient-to-br from-[#e8edf2] to-[#d1d9e2] flex items-center justify-center p-6">
        <span className="text-[#8896a6] text-sm text-center">{label}</span>
      </div>
    </div>
  );
}

function PillButton({ children, href = "https://app.firstresume.ai", outline = false }: { children: React.ReactNode; href?: string; outline?: boolean }) {
  return (
    <Link
      href={href}
      className={
        outline
          ? "inline-flex items-center border-2 border-white text-white px-8 py-3 rounded-full font-semibold text-[15px] hover:bg-white hover:text-[#1a1a1a] transition-colors"
          : "inline-flex items-center bg-[#1a1a1a] text-white px-8 py-3.5 rounded-full font-semibold text-[15px] hover:bg-[#333] transition-colors"
      }
    >
      {children}
    </Link>
  );
}

export default function JobApplicationTrackerPage() {
  return (
    <div className="bg-[#F5F7FA] min-h-screen pt-[100px]">
      {/* ─── Hero ─── */}
      <section className="max-w-[900px] mx-auto px-6 text-center pb-8">
        <h1 className="text-[36px] md:text-[48px] font-extrabold text-[#1a1a1a] leading-[1.12] mb-6">
          Finally the best job application tracker is here to help you track your applications
        </h1>
        <p className="text-[#555] text-[16px] md:text-[18px] max-w-[720px] mx-auto mb-8 leading-relaxed">
          FirstResume Kanban board is the best job application tracker that allows you to track all your job applications and put structure in your daily job search process. FirstResume helps you manage all the open job opportunities you have, in a single dashboard
        </p>
        <PillButton>Use our job search application for free &nbsp;&rarr;</PillButton>
      </section>

      {/* ─── Screenshot on gradient banner ─── */}
      <section className="relative mt-6 mb-0">
        <div className="absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-b from-[#d6dfe8] to-[#b8c5d3]" />
        <div className="relative max-w-[800px] mx-auto px-6">
          <PlaceholderImg label='Kanban board with columns: "Favorites", "Applied", "Interview" — job cards inside each column' className="w-full" />
        </div>
      </section>

      {/* ─── Steps heading ─── */}
      <section className="max-w-[1100px] mx-auto px-6 pt-20 pb-4">
        <h2 className="text-[28px] md:text-[36px] font-extrabold text-[#1a1a1a] text-center">
          Check How Job Application Tracker Works
        </h2>
      </section>

      {/* ─── Step 1: Create An Account (text LEFT, images RIGHT) ─── */}
      <section className="max-w-[1100px] mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-4">
            <h3 className="text-[24px] font-extrabold text-[#1a1a1a]">Create An Account</h3>
            <p className="text-[#555] text-[15px] leading-relaxed">
              To access the Job Application Tracker, you first need to create an account. Signing up is quick and easy—just enter your details, verify your email, and you&apos;re ready to go. Once registered, you&apos;ll have full access to organize your job applications efficiently.
            </p>
            <PillButton>Start today</PillButton>
          </div>
          <div className="flex-1 flex gap-4">
            <PlaceholderImg label="Signup form screenshot" className="flex-1" />
            <PlaceholderImg label="Person standing next to dashboard illustration (blue background)" className="flex-1" />
          </div>
        </div>
      </section>

      {/* ─── Step 2: Add Jobs To Your Board (images LEFT, text RIGHT) ─── */}
      <section className="max-w-[1100px] mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <PlaceholderImg label="All Matches dashboard — job listings with company names and match details" className="w-full" />
          </div>
          <div className="flex-1 space-y-4">
            <h3 className="text-[24px] font-extrabold text-[#1a1a1a]">Add Jobs To Your Board</h3>
            <p className="text-[#555] text-[15px] leading-relaxed">
              Go to your All Matches section and choose the job listings you want to track. Use the &lsquo;Add to Board&rsquo; option to include them in your Job Application Tracker Board. This will help you keep an organized view of your selected opportunities and categorize them later.
            </p>
            <PillButton>Start today</PillButton>
          </div>
        </div>
      </section>

      {/* ─── Step 3: Categorize Your Job Applications (text LEFT, images RIGHT) ─── */}
      <section className="max-w-[1100px] mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-4">
            <h3 className="text-[24px] font-extrabold text-[#1a1a1a]">Categorize Your Job Applications</h3>
            <p className="text-[#555] text-[15px] leading-relaxed">
              Organize the jobs on your Job Application Tracker Board. Mark your favorites, drag applied jobs to Applied, and move those with interviews to Interview. Stay on top of your job search with ease!
            </p>
            <PillButton>Start today</PillButton>
          </div>
          <div className="flex-1">
            <PlaceholderImg label="Kanban board with columns — categorized jobs with colored status indicators" className="w-full" />
          </div>
        </div>
      </section>

      {/* ─── Final CTA ─── */}
      <section className="bg-[#F0F2F5] py-16 text-center px-6">
        <div className="w-10 h-10 rounded-full bg-[#d1d5db] flex items-center justify-center mx-auto mb-6">
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="text-white">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </div>
        <h2 className="text-[28px] md:text-[36px] font-extrabold text-[#1a1a1a] mb-6">
          FirstResume Helps You Find A Job Faster
        </h2>
        <PillButton>Get Started Now</PillButton>
      </section>
    </div>
  );
}
