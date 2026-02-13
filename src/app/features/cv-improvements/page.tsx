import Link from "next/link";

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

function CheckItem({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <svg className="w-5 h-5 mt-0.5 text-[#1a1a1a] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M9 12l2 2 4-4" />
      </svg>
      <span className="text-[#555] text-[15px] leading-relaxed">{children}</span>
    </div>
  );
}

export default function CvImprovementsPage() {
  return (
    <div className="bg-[#F5F7FA] min-h-screen pt-[100px]">
      {/* ─── Hero ─── */}
      <section className="max-w-[900px] mx-auto px-6 text-center pb-8">
        <h1 className="text-[36px] md:text-[48px] font-extrabold text-[#1a1a1a] leading-[1.12] mb-6">
          Optimize your job search with statistics and feedback
        </h1>
        <p className="text-[#555] text-[16px] md:text-[18px] max-w-[720px] mx-auto mb-8 leading-relaxed">
          FirstResume offers the most advanced job search analytics to help you optimize your job search and find a job faster
        </p>
        <PillButton>Get Started Free &nbsp;&rarr;</PillButton>
      </section>

      {/* ─── Analytics Dashboard Mockup on gradient banner ─── */}
      <section className="relative mt-6 mb-0">
        <div className="absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-b from-[#d6dfe8] to-[#b8c5d3]" />
        <div className="relative max-w-[800px] mx-auto px-6">
          <div className="bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] border border-[#e5e5e5] overflow-hidden">
            <div className="p-6">
              {/* Tabs */}
              <div className="flex border-b border-[#e5e5e5] mb-6">
                <button className="px-4 py-2.5 text-[13px] font-semibold text-[#888] border-b-2 border-transparent">LOOP INFO</button>
                <button className="px-4 py-2.5 text-[13px] font-semibold text-[#888] border-b-2 border-transparent">LOOP RESULTS</button>
                <button className="px-4 py-2.5 text-[13px] font-semibold text-[#1a1a1a] border-b-2 border-[#1a1a1a]">LOOP STATS</button>
              </div>

              {/* Legend */}
              <div className="flex flex-wrap gap-4 mb-6 text-[12px]">
                <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-[#22c55e]" /><span className="text-[#555]">Matched job</span></div>
                <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-[#ef4444]" /><span className="text-[#555]">Jobs not matched due to low CV score</span></div>
                <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-[#3b82f6]" /><span className="text-[#555]">Jobs not matched due to location</span></div>
                <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-[#eab308]" /><span className="text-[#555]">Jobs not matched due to title</span></div>
              </div>

              {/* Pie/Donut Chart */}
              <div className="flex justify-center mb-6">
                <svg width="220" height="220" viewBox="0 0 220 220">
                  <circle cx="110" cy="110" r="90" fill="none" stroke="#e5e5e5" strokeWidth="40" />
                  {/* Pink/magenta - largest segment ~52% */}
                  <circle cx="110" cy="110" r="90" fill="none" stroke="#ec4899" strokeWidth="40" strokeDasharray="294 271" strokeDashoffset="0" transform="rotate(-90 110 110)" />
                  {/* Blue segment ~18% */}
                  <circle cx="110" cy="110" r="90" fill="none" stroke="#3b82f6" strokeWidth="40" strokeDasharray="102 463" strokeDashoffset="-294" transform="rotate(-90 110 110)" />
                  {/* Yellow segment ~16% */}
                  <circle cx="110" cy="110" r="90" fill="none" stroke="#eab308" strokeWidth="40" strokeDasharray="90 475" strokeDashoffset="-396" transform="rotate(-90 110 110)" />
                  {/* Green segment ~14% */}
                  <circle cx="110" cy="110" r="90" fill="none" stroke="#22c55e" strokeWidth="40" strokeDasharray="79 486" strokeDashoffset="-486" transform="rotate(-90 110 110)" />
                </svg>
              </div>

              {/* Description */}
              <p className="text-[13px] text-[#555] leading-relaxed mb-6">
                We have found <strong>1877</strong> jobs in total during our search for this loop&apos;s specified details. We accepted <strong>260</strong> of these jobs, which are your matches. You can see these in the &lsquo;Loop Results&rsquo; tab in detail. Here, we show the reasons why we rejected the rest of the jobs, so you can get an idea of the job openings in the market and tweak your loop to get more matches.
              </p>

              {/* Expandable rows */}
              <div className="space-y-2">
                {[
                  { label: "Jobs not matched due to low CV score", count: 88 },
                  { label: "Jobs not matched due to location mismatch", count: 990 },
                  { label: "Jobs not matched due to unrelated job title", count: 648 },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between bg-[#f9fafb] border border-[#e5e5e5] rounded-lg px-4 py-3">
                    <span className="text-[13px] text-[#333]">{row.label} – <strong>{row.count} jobs</strong></span>
                    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#999" strokeWidth={2}><path d="M19 9l-7 7-7-7" /></svg>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Info Bar ─── */}
      <section className="bg-gradient-to-r from-[#c4cdd8] to-[#a8b5c4] py-6">
        <div className="max-w-[800px] mx-auto text-center px-6">
          <p className="text-[#1a1a1a] text-[16px] font-bold mb-1">Stop applying blindly without getting any feedback</p>
          <p className="text-[#333] text-[15px]">Start optimizing your CV to win the most competitive positions</p>
        </div>
      </section>

      {/* ─── Main Section (text LEFT, cards RIGHT) ─── */}
      <section className="max-w-[1100px] mx-auto px-6 py-16">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left */}
          <div className="flex-1 space-y-5">
            <p className="text-[#888] text-[13px]">FirstResume offers advanced job search analytics</p>
            <h2 className="text-[28px] md:text-[32px] font-extrabold text-[#1a1a1a] leading-tight">
              Until Now You Applied And Waited. Now It&apos;s The Time To Apply And Optimize.
            </h2>
            <div className="space-y-4 pt-2">
              <CheckItem>Using our Loop statistics you can see all the important issues that causing a low rating of your CV</CheckItem>
              <CheckItem>FirstResume uses a data-driven approach to help you optimize your CV and get a high CV rating by companies</CheckItem>
              <CheckItem>In our dashboard your can find all the important fixes and start improving your CV</CheckItem>
            </div>
            <div className="pt-2">
              <PillButton>Start today</PillButton>
            </div>
          </div>

          {/* Right: 3 cards — 1 large left, 2 stacked right */}
          <div className="flex-1 flex gap-4">
            {/* Large card */}
            <div className="flex-1 bg-white rounded-xl p-6 shadow-sm border border-[#e5e5e5] flex flex-col">
              <div className="w-10 h-10 rounded-lg bg-[#E8EDF2] flex items-center justify-center mb-4">
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="#555" strokeWidth={2}>
                  <path d="M3 3v18h18" />
                  <path d="M7 16l4-8 4 4 4-8" />
                </svg>
              </div>
              <h4 className="font-bold text-[15px] text-[#1a1a1a] mb-2">Job search performance statistics</h4>
              <p className="text-[#666] text-[13px] leading-relaxed">
                FirstResume identifies the critical issues of your CV that give low rating in the ATS systems that companies use and it gives you feedback on how to fix those issues. Doing so, everyday you become more competitive.
              </p>
            </div>
            {/* 2 stacked cards */}
            <div className="flex-1 flex flex-col gap-4">
              <div className="bg-white rounded-xl p-5 shadow-sm border border-[#e5e5e5] flex-1">
                <div className="w-10 h-10 rounded-lg bg-[#E8EDF2] flex items-center justify-center mb-3">
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="#555" strokeWidth={2}>
                    <path d="M3 17l6-6 4 4 8-8" />
                    <path d="M17 3h4v4" />
                  </svg>
                </div>
                <h4 className="font-bold text-[14px] text-[#1a1a1a] mb-1">Data-driven optimizations</h4>
                <p className="text-[#666] text-[12px] leading-relaxed">
                  With FirstResume you have a way to measure and improve your job search. Every day you get updated stats and recommendations for your next steps.
                </p>
              </div>
              <div className="bg-white rounded-xl p-5 shadow-sm border border-[#e5e5e5] flex-1">
                <div className="w-10 h-10 rounded-lg bg-[#E8EDF2] flex items-center justify-center mb-3">
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="#555" strokeWidth={2}>
                    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                    <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
                  </svg>
                </div>
                <h4 className="font-bold text-[14px] text-[#1a1a1a] mb-1">Upgrade your CV</h4>
                <p className="text-[#666] text-[12px] leading-relaxed">
                  99% of the companies hiring online, use ATS (Applicant Tracking Systems) to evaluate and prioritize interviews with people with the best CVs. With FirstResume you combine daily applications and CV optimization with fresh data every day.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Still Not Convinced Banner ─── */}
      <section className="bg-[#1a1a1a] py-16">
        <div className="max-w-[700px] mx-auto text-center px-6">
          <h2 className="text-[28px] md:text-[36px] font-extrabold text-white mb-4">
            Still Not Convinced? Start With Free Account!
          </h2>
          <p className="text-[#aaa] text-[15px] mb-8 leading-relaxed">
            FirstResume users get in average 50% more interviews and they spend 10 hours less per week. Start automating your job search today.
          </p>
          <PillButton outline>Get Started Free</PillButton>
          <p className="text-[#888] text-[13px] mt-4">No credit card required</p>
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
