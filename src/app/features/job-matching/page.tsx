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

/* ── Hero Job Card Mockup ── */
function HeroJobCard() {
  return (
    <BrowserMockup className="w-full max-w-[420px]">
      <div className="p-5 bg-white">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[9px] text-[#94a3b8]">firstresume.ai/matches</span>
          <span className="text-[9px] px-2 py-0.5 rounded-full bg-[#dcfce7] text-[#16a34a] font-semibold">92% Match</span>
        </div>
        <div className="flex items-start gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-[#dbeafe] flex items-center justify-center text-[14px] font-bold text-[#2563eb]">JP</div>
          <div>
            <p className="text-[14px] font-bold text-[#1a1a1a]">Junior Project Manager</p>
            <p className="text-[10px] text-[#94a3b8]">TechCorp International</p>
          </div>
        </div>
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-[10px] text-[#555]">
            <span className="text-[#94a3b8]">Salary:</span>
            <span className="font-medium">$55,000 - $75,000</span>
          </div>
          <div className="flex items-center gap-2 text-[10px] text-[#555]">
            <span className="text-[#94a3b8]">Location:</span>
            <span className="font-medium">London, UK &middot; Hybrid</span>
          </div>
          <div className="flex items-center gap-2 text-[10px] text-[#555]">
            <span className="text-[#94a3b8]">Type:</span>
            <span className="font-medium">Full-time</span>
          </div>
        </div>
        <div className="flex gap-2">
          <div className="flex-1 h-8 rounded-full bg-[#1a1a1a] flex items-center justify-center">
            <span className="text-white text-[10px] font-semibold">Apply Now</span>
          </div>
          <div className="h-8 w-8 rounded-full border border-[#e0e4ea] flex items-center justify-center">
            <span className="text-[12px]">&#9825;</span>
          </div>
        </div>
      </div>
    </BrowserMockup>
  );
}

/* ── Loop Creation Mockup ── */
function LoopCreationMockup() {
  return (
    <BrowserMockup className="w-full">
      <div className="flex min-h-[280px]">
        <div className="w-[140px] bg-[#fafbfc] border-r border-[#e5e7eb] py-4 px-3 flex-shrink-0">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-5 h-5 rounded bg-[#1a1a1a]" />
            <span className="text-[10px] font-bold text-[#1a1a1a]">firstresume</span>
          </div>
          {["Dashboard", "My Loops", "All Matches", "Board", "Analytics"].map((item, i) => (
            <div key={item} className={`text-[9px] py-1.5 px-2 rounded mb-0.5 ${i === 1 ? "bg-[#e8edf2] font-semibold text-[#1a1a1a]" : "text-[#64748b]"}`}>
              {item}
            </div>
          ))}
        </div>
        <div className="flex-1 p-4">
          <h4 className="text-[12px] font-bold text-[#1a1a1a] mb-4">Create New Loop</h4>
          <div className="space-y-3">
            {[
              { label: "Job Title", value: "Software Engineer" },
              { label: "Location", value: "Remote / San Francisco" },
              { label: "Experience Level", value: "Mid-level (3-5 years)" },
              { label: "Keywords", value: "React, TypeScript, Node.js" },
            ].map((f) => (
              <div key={f.label}>
                <label className="text-[9px] text-[#64748b] font-medium block mb-0.5">{f.label}</label>
                <div className="h-6 rounded border border-[#e0e4ea] bg-[#f9fafb] px-2 flex items-center">
                  <span className="text-[9px] text-[#555]">{f.value}</span>
                </div>
              </div>
            ))}
            <div className="flex gap-2 pt-2">
              <div className="h-7 px-4 rounded-full bg-[#1a1a1a] flex items-center justify-center">
                <span className="text-white text-[9px] font-semibold">Create Loop</span>
              </div>
              <div className="h-7 px-4 rounded-full border border-[#e0e4ea] flex items-center justify-center">
                <span className="text-[9px] text-[#64748b]">Cancel</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </BrowserMockup>
  );
}

/* ── All Matches Dashboard Mockup ── */
function AllMatchesDashMockup() {
  const jobs = [
    { company: "Google", role: "Software Engineer", match: "92%", status: "Applied" },
    { company: "Stripe", role: "Frontend Developer", match: "88%", status: "New" },
    { company: "Meta", role: "Product Designer", match: "85%", status: "Applied" },
    { company: "Airbnb", role: "Data Analyst", match: "81%", status: "Interview" },
    { company: "Shopify", role: "Backend Engineer", match: "79%", status: "New" },
  ];
  return (
    <BrowserMockup className="w-full">
      <div className="p-4 bg-white">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-[12px] font-bold text-[#1a1a1a]">All Matches &amp; Applications</h4>
          <span className="text-[9px] text-[#94a3b8]">{jobs.length} results</span>
        </div>
        <div className="grid grid-cols-[1.2fr_1fr_0.5fr_0.6fr] gap-2 text-[9px] text-[#94a3b8] font-medium pb-2 border-b border-[#f0f1f3] mb-1">
          <span>Company</span><span>Role</span><span>Match</span><span>Status</span>
        </div>
        {jobs.map((j) => (
          <div key={j.company} className="grid grid-cols-[1.2fr_1fr_0.5fr_0.6fr] gap-2 py-1.5 text-[10px] border-b border-[#f8f9fa] items-center">
            <div className="flex items-center gap-1.5">
              <div className="w-5 h-5 rounded-full bg-[#e8edf2] flex items-center justify-center text-[8px] font-bold text-[#64748b]">{j.company[0]}</div>
              <span className="font-medium text-[#1a1a1a]">{j.company}</span>
            </div>
            <span className="text-[#555]">{j.role}</span>
            <span className="text-[#10b981] font-semibold">{j.match}</span>
            <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium ${j.status === "Interview" ? "bg-[#dbeafe] text-[#2563eb]" : j.status === "Applied" ? "bg-[#dcfce7] text-[#16a34a]" : "bg-[#f0f1f3] text-[#64748b]"}`}>{j.status}</span>
          </div>
        ))}
      </div>
    </BrowserMockup>
  );
}

/* ── Job Progress Tracking Mockup ── */
function JobProgressMockup() {
  return (
    <BrowserMockup className="w-full">
      <div className="p-4 bg-white">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-8 h-8 rounded-lg bg-[#dbeafe] flex items-center justify-center text-[10px] font-bold text-[#2563eb]">SM</div>
          <div>
            <p className="text-[12px] font-bold text-[#1a1a1a]">Scrum Master / Agile Project Manager</p>
            <p className="text-[9px] text-[#94a3b8]">TechCorp &middot; Berlin, Germany</p>
          </div>
        </div>
        {/* Timeline */}
        <div className="mb-4">
          <h5 className="text-[10px] font-semibold text-[#1a1a1a] mb-2">Timeline</h5>
          <div className="space-y-2">
            {[
              { date: "Feb 10", event: "Application sent", done: true },
              { date: "Feb 11", event: "Email opened by recruiter", done: true },
              { date: "Feb 12", event: "CV downloaded", done: true },
              { date: "Pending", event: "Interview scheduled", done: false },
            ].map((t) => (
              <div key={t.event} className="flex items-center gap-2">
                <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[8px] ${t.done ? "bg-[#22c55e] text-white" : "border border-[#e0e4ea] text-[#94a3b8]"}`}>
                  {t.done ? "✓" : "○"}
                </div>
                <span className="text-[9px] text-[#94a3b8] w-12">{t.date}</span>
                <span className={`text-[9px] ${t.done ? "text-[#1a1a1a]" : "text-[#94a3b8]"}`}>{t.event}</span>
              </div>
            ))}
          </div>
        </div>
        {/* Stats */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "Email opens", val: "3" },
            { label: "CV views", val: "2" },
            { label: "Link clicks", val: "1" },
          ].map((s) => (
            <div key={s.label} className="bg-[#f9fafb] rounded p-2 text-center">
              <p className="text-[14px] font-bold text-[#1a1a1a]">{s.val}</p>
              <p className="text-[8px] text-[#94a3b8]">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </BrowserMockup>
  );
}

/* ── Analytics Pie Chart Mockup ── */
function AnalyticsMockup() {
  return (
    <BrowserMockup className="w-full">
      <div className="p-5 bg-white flex items-center gap-6">
        {/* Donut chart */}
        <div className="flex-shrink-0">
          <svg width="140" height="140" viewBox="0 0 140 140">
            <circle cx="70" cy="70" r="55" fill="none" stroke="#e5e7eb" strokeWidth="20" />
            <circle cx="70" cy="70" r="55" fill="none" stroke="#3b82f6" strokeWidth="20" strokeDasharray="110 345" strokeDashoffset="0" strokeLinecap="round" />
            <circle cx="70" cy="70" r="55" fill="none" stroke="#22c55e" strokeWidth="20" strokeDasharray="70 345" strokeDashoffset="-110" strokeLinecap="round" />
            <circle cx="70" cy="70" r="55" fill="none" stroke="#f59e0b" strokeWidth="20" strokeDasharray="55 345" strokeDashoffset="-180" strokeLinecap="round" />
            <circle cx="70" cy="70" r="55" fill="none" stroke="#ef4444" strokeWidth="20" strokeDasharray="40 345" strokeDashoffset="-235" strokeLinecap="round" />
            <text x="70" y="66" textAnchor="middle" className="text-[18px] font-bold" fill="#1a1a1a">247</text>
            <text x="70" y="80" textAnchor="middle" className="text-[8px]" fill="#94a3b8">Total Jobs</text>
          </svg>
        </div>
        {/* Legend + stats */}
        <div className="space-y-2">
          {[
            { color: "#3b82f6", label: "Applied", pct: "32%", num: "79" },
            { color: "#22c55e", label: "Interviews", pct: "20%", num: "50" },
            { color: "#f59e0b", label: "Pending", pct: "16%", num: "39" },
            { color: "#ef4444", label: "Rejected", pct: "12%", num: "29" },
            { color: "#e5e7eb", label: "New Matches", pct: "20%", num: "50" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
              <span className="text-[10px] text-[#1a1a1a] font-medium w-20">{item.label}</span>
              <span className="text-[10px] text-[#94a3b8]">{item.pct}</span>
              <span className="text-[10px] text-[#64748b] font-semibold">({item.num})</span>
            </div>
          ))}
        </div>
      </div>
    </BrowserMockup>
  );
}

/* ── Kanban Board Mockup ── */
function KanbanMockup() {
  const cols = [
    { title: "Favorites", color: "#f59e0b", cards: [{ company: "Google", role: "SWE" }, { company: "Stripe", role: "Frontend" }] },
    { title: "Applied", color: "#3b82f6", cards: [{ company: "Meta", role: "Designer" }, { company: "Airbnb", role: "Analyst" }, { company: "Shopify", role: "Backend" }] },
    { title: "Interview", color: "#10b981", cards: [{ company: "Netflix", role: "Senior SWE" }] },
    { title: "Offer", color: "#8b5cf6", cards: [{ company: "Apple", role: "PM" }] },
  ];
  return (
    <BrowserMockup className="w-full">
      <div className="bg-[#fafbfc] p-4">
        <div className="grid grid-cols-4 gap-2">
          {cols.map((col) => (
            <div key={col.title}>
              <div className="flex items-center gap-1.5 mb-2">
                <span className="w-2 h-2 rounded-full" style={{ background: col.color }} />
                <span className="text-[9px] font-bold text-[#1a1a1a] uppercase tracking-wide">{col.title}</span>
                <span className="ml-auto text-[8px] text-[#94a3b8]">{col.cards.length}</span>
              </div>
              <div className="space-y-1.5">
                {col.cards.map((c) => (
                  <div key={c.company + c.role} className="bg-white rounded border border-[#e5e7eb] p-2 shadow-sm">
                    <p className="text-[9px] font-semibold text-[#1a1a1a]">{c.role}</p>
                    <p className="text-[8px] text-[#94a3b8]">{c.company}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </BrowserMockup>
  );
}

/* ═══════════════════════════════════════════════════════ */

export default function JobMatchingPage() {
  return (
    <div className="bg-[#F5F7FA] min-h-screen pt-[100px]">
      {/* ─── Hero: Split layout ─── */}
      <section className="flex flex-col md:flex-row min-h-[480px]">
        {/* Left: dark bg */}
        <div className="flex-1 bg-[#1e293b] px-8 md:px-14 py-16 flex flex-col justify-center">
          <h1 className="text-[28px] md:text-[40px] font-extrabold text-white leading-[1.15] mb-5 tracking-tight max-w-[480px]">
            The most advanced Job Matching Platform to help you get a job
          </h1>
          <p className="text-[#b0bec5] text-[14px] md:text-[15px] max-w-[440px] mb-7 leading-relaxed">
            Use AI to accelerate your job search. Search and apply across all the top job platforms.
            With Smart job matching and AI, find your dream job. Click the button or call us for more
            information and pricing.
          </p>
          <div className="flex items-center gap-4 flex-wrap">
            <PillButton>Book a call with us</PillButton>
          </div>
          <Link href="#" className="text-[#60a5fa] text-[13px] mt-3 hover:underline">
            or Talk to our team
          </Link>
        </div>
        {/* Right: white bg with job card */}
        <div className="flex-1 bg-white px-8 py-16 flex items-center justify-center">
          <HeroJobCard />
        </div>
      </section>

      {/* ─── Help Clients Section ─── */}
      <section className="max-w-[900px] mx-auto px-6 py-20 text-center">
        <h2 className="text-[24px] md:text-[32px] font-extrabold text-[#1a1a1a] mb-4">
          Help Your Clients Accelerate Their Job Search
        </h2>
        <p className="text-[#666] text-[14px] max-w-[620px] mx-auto mb-10 leading-relaxed">
          We FirstResume helps Agencies for individuals and businesses find the best match. Apply to
          the best companies with just 30 mins of setup for free, we will even help you. Client show
          for free
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-w-[600px] mx-auto">
          {[
            { label: "Automatically Apply", active: true },
            { label: "Email Templates", active: false },
            { label: "Resume/Cover", active: false },
            { label: "Job Filtering", active: false },
            { label: "CV Improvements tips", active: false },
            { label: "Multiple job searches in parallel", active: false },
          ].map((tab) => (
            <div
              key={tab.label}
              className={`rounded-lg px-4 py-3 text-[13px] font-medium border transition-colors ${
                tab.active
                  ? "bg-[#1e293b] text-white border-[#1e293b]"
                  : "bg-white text-[#555] border-[#e5e7eb] hover:border-[#ccc]"
              }`}
            >
              {tab.label}
            </div>
          ))}
        </div>
      </section>

      {/* ─── Bootcamps Section ─── */}
      <section className="max-w-[800px] mx-auto px-6 py-16">
        <h2 className="text-[24px] md:text-[32px] font-extrabold text-[#1a1a1a] text-center mb-10">
          Here Is How FirstResume For Bootcamps Works
        </h2>
        <div className="space-y-6 mb-10">
          <div className="flex gap-4">
            <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#f0f1f3] flex items-center justify-center text-[13px] font-bold text-[#1a1a1a]">1</span>
            <p className="text-[14px] text-[#555] leading-relaxed">
              Identify new companies that are a good match with your existing pool of candidates (CVs
              from your applicants). We match with 1000&apos;s of companies. From these matches you can
              just &ldquo;apply&rdquo; and the system will automatically forward the CV and cover letter
              to companies on your behalf.
            </p>
          </div>
          <div className="flex gap-4">
            <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#f0f1f3] flex items-center justify-center text-[13px] font-bold text-[#1a1a1a]">2</span>
            <p className="text-[14px] text-[#555] leading-relaxed">
              For better managing the job search process of your entire group of candidates, the
              ability to group your dashboard by candidate, CV template, at a company, job search, Key
              word level. Find out if from your pool of candidates you get responses, and if there are
              candidates that&apos;s...
            </p>
          </div>
        </div>
        <div className="text-center">
          <PillButton>Book a call with us</PillButton>
        </div>
      </section>

      {/* ─── Alternating Sections ─── */}
      <section className="max-w-[1000px] mx-auto px-6 pb-8">
        <p className="text-[12px] text-[#94a3b8] font-medium mb-2 tracking-wide">
          Create and Manage automated job searches
        </p>
      </section>

      {/* Sub-section 1: text LEFT, screenshot RIGHT */}
      <section className="max-w-[1000px] mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 space-y-4 max-w-[400px]">
            <h3 className="text-[22px] md:text-[26px] font-extrabold text-[#1a1a1a]">
              Create A New Automated Job Search
            </h3>
            <p className="text-[#666] text-[14px] leading-relaxed">
              Start by creating a new loop in your FirstResume Dashboard. Each loop represents a
              unique job search strategy to target specific roles, industries, or locations. Configure
              settings to match your criteria, like job title, location, and experience level, and then
              sit back as FirstResume starts finding relevant job opportunities for you.
            </p>
            <PillButton>Start today</PillButton>
          </div>
          <div className="flex-1">
            <LoopCreationMockup />
          </div>
        </div>
      </section>

      {/* Sub-section 2: screenshot LEFT, text RIGHT */}
      <section className="max-w-[1000px] mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1">
            <AllMatchesDashMockup />
          </div>
          <div className="flex-1 space-y-4 max-w-[400px]">
            <h3 className="text-[22px] md:text-[26px] font-extrabold text-[#1a1a1a]">
              Find All Your Matches And Applications In A Single Dashboard
            </h3>
            <p className="text-[#666] text-[14px] leading-relaxed">
              View all your job matches and submitted applications in one centralized dashboard.
              FirstResume compiles data from a set of tools, based on the highest search criteria and
              ranks them for you.
            </p>
            <PillButton>Start today</PillButton>
          </div>
        </div>
      </section>

      {/* Sub-section 3: text LEFT, screenshot RIGHT */}
      <section className="max-w-[1000px] mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 space-y-4 max-w-[400px]">
            <h3 className="text-[22px] md:text-[26px] font-extrabold text-[#1a1a1a]">
              Track Progress For Each Job
            </h3>
            <p className="text-[#666] text-[14px] leading-relaxed">
              See what you were automatically applied to and if they read whether the company&apos;s
              opened your email stats, click statistics to improve your search and be a two way match
              &mdash; one streamlined dashboard.
            </p>
            <PillButton>Start today</PillButton>
          </div>
          <div className="flex-1">
            <JobProgressMockup />
          </div>
        </div>
      </section>

      {/* Sub-section 4: screenshot LEFT, text RIGHT */}
      <section className="max-w-[1000px] mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1">
            <AnalyticsMockup />
          </div>
          <div className="flex-1 space-y-4 max-w-[400px]">
            <h3 className="text-[22px] md:text-[26px] font-extrabold text-[#1a1a1a]">
              Track All Important Metrics And Improve Your Job Search
            </h3>
            <p className="text-[#666] text-[14px] leading-relaxed">
              FirstResume smart matching intelligence will identify, locate your CV and documents,
              categorize the number of offers by interview.
            </p>
            <PillButton>Start today</PillButton>
          </div>
        </div>
      </section>

      {/* Sub-section 5: text LEFT, screenshot RIGHT */}
      <section className="max-w-[1000px] mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 space-y-4 max-w-[400px]">
            <h3 className="text-[22px] md:text-[26px] font-extrabold text-[#1a1a1a]">
              Organize Your Job Search With The Kanban Board
            </h3>
            <p className="text-[#666] text-[14px] leading-relaxed">
              Use the Kanban board, how you can organize your job search in any method, favorites, for
              searching, pool, sideline and or your state of your process. FirstResume offers the most
              advanced job tracker that connects with your search, so you don&apos;t miss any favorites
              platforms giving you so much more than just an Excel, Notion, Google Sheets or Sone
              Trello.
            </p>
            <PillButton>Start today</PillButton>
          </div>
          <div className="flex-1">
            <KanbanMockup />
          </div>
        </div>
      </section>

      {/* ─── Final CTA ─── */}
      <section className="bg-[#eef0f4] py-16 text-center px-6 mt-8">
        <div className="w-12 h-12 rounded-full bg-[#1e293b] flex items-center justify-center mx-auto mb-5">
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
