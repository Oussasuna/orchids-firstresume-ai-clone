import Link from "next/link";

/* ── Shared UI ── */
function PillButton({
  children,
  href = "https://app.firstresume.ai",
  variant = "dark",
}: {
  children: React.ReactNode;
  href?: string;
  variant?: "dark" | "outline-white";
}) {
  const base = "inline-flex items-center px-7 py-3 rounded-full font-semibold text-[14px] transition-colors";
  const styles = {
    dark: "bg-[#1a1a1a] text-white hover:bg-[#333]",
    "outline-white": "border border-white text-white hover:bg-white hover:text-[#1a1a1a]",
  };
  return (
    <Link href={href} className={`${base} ${styles[variant]}`}>
      {children}
    </Link>
  );
}

function BrowserMockup({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white rounded-lg shadow-[0_2px_24px_rgba(0,0,0,0.10)] border border-[#e0e4ea] overflow-hidden ${className}`}>
      <div className="flex items-center gap-1.5 px-3 py-2 bg-[#f6f7f9] border-b border-[#e5e7eb]">
        <span className="w-[10px] h-[10px] rounded-full bg-[#ff5f57]" />
        <span className="w-[10px] h-[10px] rounded-full bg-[#febc2e]" />
        <span className="w-[10px] h-[10px] rounded-full bg-[#28c840]" />
        <div className="ml-3 flex-1 h-5 rounded bg-white border border-[#e0e4ea]" />
      </div>
      <div className="p-0">{children}</div>
    </div>
  );
}

/* ── Hero Dashboard Mockup ── */
function AggregatorDashboardMockup() {
  const jobs = [
    { company: "Google", role: "Software Engineer", loc: "Mountain View, CA", date: "2 days ago", board: "LinkedIn", highlight: true },
    { company: "Stripe", role: "Frontend Developer", loc: "Remote", date: "1 day ago", board: "Indeed" , highlight: false },
    { company: "Airbnb", role: "Data Analyst", loc: "San Francisco, CA", date: "3 days ago", board: "Glassdoor", highlight: false },
    { company: "Meta", role: "Product Designer", loc: "New York, NY", date: "Today", board: "LinkedIn", highlight: true },
    { company: "Shopify", role: "Backend Engineer", loc: "Remote", date: "4 days ago", board: "ZipRecruiter", highlight: false },
    { company: "Netflix", role: "Senior SWE", loc: "Los Angeles, CA", date: "1 day ago", board: "Monster", highlight: false },
  ];

  return (
    <BrowserMockup className="w-full max-w-[700px] mx-auto">
      <div className="flex min-h-[340px]">
        {/* Sidebar */}
        <div className="w-[140px] bg-[#fafbfc] border-r border-[#e5e7eb] py-4 px-3 flex-shrink-0">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-5 h-5 rounded bg-[#1a1a1a]" />
            <span className="text-[11px] font-bold text-[#1a1a1a]">firstresume</span>
          </div>
          {["All Matches", "Board", "Analytics", "Email Templates", "Settings"].map((item, i) => (
            <div key={item} className={`text-[10px] py-1.5 px-2 rounded mb-0.5 ${i === 0 ? "bg-[#e8edf2] font-semibold text-[#1a1a1a]" : "text-[#64748b]"}`}>
              {item}
            </div>
          ))}
        </div>
        {/* Main */}
        <div className="flex-1 p-4 overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-[12px] font-bold text-[#1a1a1a]">All Matches</h4>
            <div className="flex gap-2">
              <span className="text-[9px] px-2 py-1 rounded bg-[#14b8a6] text-white">Filters</span>
            </div>
          </div>
          {/* Table header */}
          <div className="grid grid-cols-[1.2fr_1fr_0.8fr_0.6fr_0.6fr] gap-2 text-[9px] text-[#94a3b8] font-medium pb-2 border-b border-[#f0f1f3] mb-1">
            <span>Company</span><span>Job Title</span><span>Location</span><span>Posted</span><span>Source</span>
          </div>
          {/* Rows */}
          {jobs.map((j) => (
            <div key={j.company + j.role} className={`grid grid-cols-[1.2fr_1fr_0.8fr_0.6fr_0.6fr] gap-2 py-1.5 text-[10px] border-b border-[#f8f9fa] items-center ${j.highlight ? "relative" : ""}`}>
              <div className="flex items-center gap-1.5">
                <div className="w-5 h-5 rounded-full bg-[#e8edf2] flex items-center justify-center text-[8px] font-bold text-[#64748b]">{j.company[0]}</div>
                <span className="font-medium text-[#1a1a1a]">{j.company}</span>
              </div>
              <span className="text-[#555]">{j.role}</span>
              <span className="text-[#94a3b8]">{j.loc}</span>
              <span className="text-[#94a3b8]">{j.date}</span>
              <span className={`text-[#64748b] ${j.highlight ? "ring-2 ring-red-400 rounded px-1" : ""}`}>{j.board}</span>
            </div>
          ))}
        </div>
      </div>
    </BrowserMockup>
  );
}

/* ── Filter Panel Mockup ── */
function FilterPanelMockup() {
  return (
    <BrowserMockup className="w-full">
      <div className="flex min-h-[280px]">
        {/* Filter sidebar */}
        <div className="w-[180px] bg-[#fafbfc] border-r border-[#e5e7eb] py-4 px-3 flex-shrink-0">
          <h4 className="text-[11px] font-bold text-[#1a1a1a] mb-3">Filters</h4>
          <div className="space-y-3">
            <div>
              <label className="text-[9px] text-[#64748b] font-medium block mb-1">Job Board</label>
              <div className="h-6 rounded border-2 border-red-400 bg-white px-2 flex items-center">
                <span className="text-[9px] text-[#1a1a1a]">LinkedIn</span>
                <span className="ml-auto text-[8px] text-[#94a3b8]">&#9660;</span>
              </div>
            </div>
            <div>
              <label className="text-[9px] text-[#64748b] font-medium block mb-1">Location</label>
              <div className="h-6 rounded border border-[#e0e4ea] bg-white px-2 flex items-center">
                <span className="text-[9px] text-[#94a3b8]">All locations</span>
              </div>
            </div>
            <div>
              <label className="text-[9px] text-[#64748b] font-medium block mb-1">Date Posted</label>
              <div className="h-6 rounded border border-[#e0e4ea] bg-white px-2 flex items-center">
                <span className="text-[9px] text-[#94a3b8]">Any time</span>
              </div>
            </div>
            <div className="pt-2">
              <div className="h-6 w-16 rounded bg-[#14b8a6] flex items-center justify-center">
                <span className="text-white text-[9px] font-semibold">Apply</span>
              </div>
            </div>
          </div>
        </div>
        {/* Job list */}
        <div className="flex-1 p-4 overflow-hidden">
          <div className="text-[11px] font-bold text-[#1a1a1a] mb-3">Results from LinkedIn</div>
          {[
            { company: "Google", role: "Software Engineer", loc: "Mountain View, CA" },
            { company: "Meta", role: "Product Designer", loc: "New York, NY" },
            { company: "Amazon", role: "Cloud Architect", loc: "Seattle, WA" },
            { company: "Microsoft", role: "PM Lead", loc: "Remote" },
          ].map((j) => (
            <div key={j.company} className="flex items-center gap-2 py-2 border-b border-[#f0f1f3]">
              <div className="w-6 h-6 rounded-full bg-[#e8edf2] flex items-center justify-center text-[8px] font-bold text-[#64748b]">{j.company[0]}</div>
              <div>
                <p className="text-[10px] font-semibold text-[#1a1a1a]">{j.role}</p>
                <p className="text-[9px] text-[#94a3b8]">{j.company} &middot; {j.loc}</p>
              </div>
              <span className="ml-auto text-[8px] px-1.5 py-0.5 rounded ring-2 ring-red-400 text-[#64748b]">LinkedIn</span>
            </div>
          ))}
        </div>
      </div>
    </BrowserMockup>
  );
}

/* ── Job Detail Card Mockup ── */
function JobDetailMockup() {
  return (
    <BrowserMockup className="w-full">
      <div className="p-5 bg-white">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-[#e8edf2] flex items-center justify-center text-[14px] font-bold text-[#64748b]">S</div>
          <div>
            <p className="text-[12px] font-bold text-[#1a1a1a]">Shopify</p>
            <p className="text-[10px] text-[#94a3b8]">Ottawa, Canada &middot; Remote</p>
          </div>
        </div>
        <div className="mb-3 flex items-center gap-2">
          <span className="text-[9px] text-[#64748b]">Source:</span>
          <span className="text-[9px] px-2 py-0.5 rounded ring-2 ring-red-400 font-medium text-[#1a1a1a] bg-[#f9fafb]">Indeed</span>
        </div>
        <h3 className="text-[15px] font-bold text-[#1a1a1a] mb-2">Senior Frontend Engineer</h3>
        <div className="space-y-2 text-[10px] text-[#555] leading-relaxed">
          <p>We are looking for a Senior Frontend Engineer to join our growing team. You will work on building next-generation commerce experiences that power millions of merchants worldwide.</p>
          <p><strong>Requirements:</strong></p>
          <ul className="list-disc pl-4 space-y-1">
            <li>5+ years of experience with React/TypeScript</li>
            <li>Experience with large-scale web applications</li>
            <li>Strong understanding of web performance</li>
          </ul>
          <p><strong>Benefits:</strong> Competitive salary, equity, remote-first culture, health insurance, learning budget.</p>
        </div>
      </div>
    </BrowserMockup>
  );
}

/* ═══════════════════════════════════════════════════════ */

export default function JobAggregatorPage() {
  return (
    <div className="bg-[#F5F7FA] min-h-screen pt-[100px]">
      {/* ─── Hero ─── */}
      <section className="max-w-[780px] mx-auto px-6 text-center pb-6">
        <h1 className="text-[32px] md:text-[44px] font-extrabold text-[#1a1a1a] leading-[1.15] mb-5 tracking-tight">
          Aggregate Job postings from 20 job boards in one platform
        </h1>
        <p className="text-[#666] text-[14px] md:text-[15px] max-w-[660px] mx-auto mb-7 leading-relaxed">
          FirstResume simplifies your job search by aggregating job postings from 20 top job boards
          into one powerful platform. No more switching between multiple websites&mdash; access all
          opportunities in one place and apply effortlessly. Whether you&apos;re a job seeker or a
          recruiter, FirstResume streamlines the process, saving you time and effort.
        </p>
        <PillButton>Get Started &nbsp;&rarr;</PillButton>
      </section>

      {/* ─── Screenshot on gradient banner ─── */}
      <section className="relative mt-4">
        <div className="absolute inset-x-0 bottom-0 h-[55%]">
          <div className="w-full h-full bg-gradient-to-b from-[#d2dbe6] to-[#b0becf] rounded-t-[32px]" />
        </div>
        <div className="relative max-w-[720px] mx-auto px-6 pb-0">
          <AggregatorDashboardMockup />
        </div>
        <div className="w-full h-6 bg-[#a4b3c4]" />
      </section>

      {/* ─── Info Bar ─── */}
      <section className="bg-[#eef0f4] py-5 border-y border-[#dde1e8]">
        <p className="text-center text-[14px] md:text-[15px] text-[#1a1a1a] font-medium max-w-[700px] mx-auto px-6">
          For every job search (loop) that you create, FirstResume will search in 20 Job boards,
          will aggregate the job results in a single dashboard.
        </p>
      </section>

      {/* ─── Section heading ─── */}
      <section className="max-w-[780px] mx-auto px-6 pt-20 pb-8">
        <h2 className="text-[24px] md:text-[32px] font-extrabold text-[#1a1a1a] text-center">
          See Where Each Job Comes From: 2 Easy Ways To Identify The Job Board!
        </h2>
      </section>

      {/* ─── Sub-section 1: text LEFT, screenshot RIGHT ─── */}
      <section className="max-w-[1000px] mx-auto px-6 py-14">
        <div className="flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 space-y-4 max-w-[400px]">
            <h3 className="text-[22px] md:text-[26px] font-extrabold text-[#1a1a1a]">
              Filter And View Jobs By Job Board
            </h3>
            <p className="text-[#666] text-[14px] leading-relaxed">
              In the All Matches tab on your FirstResume dashboard, you can use the filters to see
              jobs from specific job boards. Simply open the filters, select your preferred job board,
              and instantly view all matching job opportunities from that source. This helps you focus
              on the platforms you trust the most.
            </p>
            <PillButton>Start today</PillButton>
          </div>
          <div className="flex-1">
            <FilterPanelMockup />
          </div>
        </div>
      </section>

      {/* ─── Sub-section 2: screenshot LEFT, text RIGHT ─── */}
      <section className="max-w-[1000px] mx-auto px-6 py-14">
        <div className="flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1">
            <JobDetailMockup />
          </div>
          <div className="flex-1 space-y-4 max-w-[400px]">
            <h3 className="text-[22px] md:text-[26px] font-extrabold text-[#1a1a1a]">
              Check The Job Posting Details
            </h3>
            <p className="text-[#666] text-[14px] leading-relaxed">
              When you open a job match in FirstResume, you&apos;ll see the job board&apos;s name
              directly in the job details. Along with that, you can find all the important
              information, including the company name, job title, and full job description. This gives
              you full transparency on where each opportunity comes from and what it offers.
            </p>
            <PillButton>Start today</PillButton>
          </div>
        </div>
      </section>

      {/* ─── Bottom CTA Banner (dark) ─── */}
      <section className="bg-[#1e293b] py-16 text-center px-6">
        <h2 className="text-[24px] md:text-[32px] font-extrabold text-white mb-4">
          Still Not Convinced? Start With Free Account!
        </h2>
        <p className="text-[#b0bec5] text-[14px] max-w-[560px] mx-auto mb-7 leading-relaxed">
          FirstResume users get in average 50% more interviews and they spend 10 hours less per
          week. Start automating your job search today.
        </p>
        <PillButton variant="outline-white">Start Free Trial</PillButton>
        <p className="text-[#94a3b8] text-[12px] mt-3">No credit card required</p>
      </section>

      {/* ─── Final CTA ─── */}
      <section className="bg-[#eef0f4] py-16 text-center px-6">
        <div className="w-12 h-12 rounded-full bg-[#c8cdd5] flex items-center justify-center mx-auto mb-5">
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="text-white">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </div>
        <h2 className="text-[24px] md:text-[32px] font-extrabold text-[#1a1a1a] mb-6">
          FirstResume Helps You Find A Job Faster
        </h2>
        <PillButton>Get Started Now</PillButton>
      </section>
    </div>
  );
}
