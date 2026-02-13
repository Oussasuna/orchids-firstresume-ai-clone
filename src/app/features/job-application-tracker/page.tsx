import Link from "next/link";

function PillButton({
  children,
  href = "https://app.firstresume.ai",
}: {
  children: React.ReactNode;
  href?: string;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center bg-[#1a1a1a] text-white px-7 py-3 rounded-full font-semibold text-[14px] hover:bg-[#333] transition-colors"
    >
      {children}
    </Link>
  );
}

/* ── Fake browser chrome wrapper ── */
function BrowserMockup({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`bg-white rounded-lg shadow-[0_2px_24px_rgba(0,0,0,0.10)] border border-[#e0e4ea] overflow-hidden ${className}`}
    >
      {/* title‑bar */}
      <div className="flex items-center gap-1.5 px-3 py-2 bg-[#f6f7f9] border-b border-[#e5e7eb]">
        <span className="w-[10px] h-[10px] rounded-full bg-[#ff5f57]" />
        <span className="w-[10px] h-[10px] rounded-full bg-[#febc2e]" />
        <span className="w-[10px] h-[10px] rounded-full bg-[#28c840]" />
        <div className="ml-3 flex-1 h-5 rounded bg-white border border-[#e0e4ea]" />
      </div>
      {/* content */}
      <div className="p-0">{children}</div>
    </div>
  );
}

/* ── Kanban board mockup (hero) ── */
function KanbanBoard() {
  const cols = [
    {
      title: "Favorites",
      color: "#f59e0b",
      cards: [
        { company: "Google", role: "Software Engineer", tag: "Remote" },
        { company: "Stripe", role: "Frontend Dev", tag: "Hybrid" },
      ],
    },
    {
      title: "Applied",
      color: "#3b82f6",
      cards: [
        { company: "Meta", role: "Product Designer", tag: "On-site" },
        { company: "Airbnb", role: "Data Analyst", tag: "Remote" },
        { company: "Shopify", role: "Backend Eng", tag: "Remote" },
      ],
    },
    {
      title: "Interview",
      color: "#10b981",
      cards: [
        { company: "Netflix", role: "Senior SWE", tag: "On-site" },
      ],
    },
  ];

  return (
    <div className="bg-[#fafbfc] p-4 md:p-6">
      {/* top bar */}
      <div className="flex items-center gap-3 mb-5">
        <div className="text-[13px] font-semibold text-[#1a1a1a] flex items-center gap-1.5">
          <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
          Board
        </div>
      </div>
      {/* columns */}
      <div className="grid grid-cols-3 gap-3 md:gap-4">
        {cols.map((col) => (
          <div key={col.title}>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: col.color }} />
              <span className="text-[12px] font-bold text-[#1a1a1a] uppercase tracking-wide">
                {col.title}
              </span>
              <span className="ml-auto text-[11px] text-[#94a3b8] font-medium">{col.cards.length}</span>
            </div>
            <div className="space-y-2">
              {col.cards.map((c) => (
                <div
                  key={c.company + c.role}
                  className="bg-white rounded-md border border-[#e5e7eb] p-2.5 shadow-sm"
                >
                  <p className="text-[11px] font-semibold text-[#1a1a1a] leading-tight">
                    {c.role}
                  </p>
                  <p className="text-[10px] text-[#64748b] mt-0.5">{c.company}</p>
                  <span
                    className="inline-block mt-1.5 text-[9px] font-medium px-1.5 py-0.5 rounded-full"
                    style={{
                      background: col.color + "18",
                      color: col.color,
                    }}
                  >
                    {c.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Signup form mockup ── */
function SignupFormMockup() {
  return (
    <BrowserMockup className="flex-1">
      <div className="bg-white p-5 space-y-3">
        <h4 className="text-[13px] font-bold text-[#1a1a1a] mb-3">Create your account</h4>
        {["First name", "Last name", "Email address", "Password"].map((f) => (
          <div key={f}>
            <label className="text-[10px] text-[#64748b] font-medium block mb-1">{f}</label>
            <div className="h-7 rounded border border-[#e0e4ea] bg-[#f9fafb]" />
          </div>
        ))}
        <div className="pt-2">
          <div className="h-8 rounded-full bg-[#1a1a1a] flex items-center justify-center">
            <span className="text-white text-[11px] font-semibold">Sign Up</span>
          </div>
        </div>
      </div>
    </BrowserMockup>
  );
}

/* ── Person illustration ── */
function PersonIllustration() {
  return (
    <div className="flex-1 bg-[#e0f0ff] rounded-lg flex items-center justify-center min-h-[220px] overflow-hidden">
      <svg width="120" height="180" viewBox="0 0 120 180" fill="none">
        {/* person */}
        <circle cx="60" cy="40" r="18" fill="#2563eb" />
        <rect x="42" y="60" width="36" height="50" rx="8" fill="#2563eb" />
        <rect x="30" y="68" width="12" height="35" rx="5" fill="#2563eb" />
        <rect x="78" y="68" width="12" height="35" rx="5" fill="#2563eb" />
        <rect x="45" y="110" width="12" height="40" rx="5" fill="#1e40af" />
        <rect x="63" y="110" width="12" height="40" rx="5" fill="#1e40af" />
        {/* dashboard element */}
        <rect x="80" y="20" width="35" height="25" rx="3" fill="white" opacity="0.9" />
        <rect x="84" y="25" width="16" height="2" rx="1" fill="#94a3b8" />
        <rect x="84" y="30" width="24" height="2" rx="1" fill="#94a3b8" />
        <rect x="84" y="35" width="20" height="2" rx="1" fill="#94a3b8" />
      </svg>
    </div>
  );
}

/* ── All Matches dashboard mockup ── */
function AllMatchesMockup() {
  const jobs = [
    { company: "Meta", role: "Product Designer", match: "92%", loc: "Remote" },
    { company: "Google", role: "Software Engineer", match: "88%", loc: "Mountain View, CA" },
    { company: "Airbnb", role: "Data Analyst", match: "85%", loc: "San Francisco, CA" },
    { company: "Stripe", role: "Frontend Developer", match: "81%", loc: "Remote" },
  ];
  return (
    <BrowserMockup className="w-full">
      <div className="bg-white p-4 md:p-5">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-[13px] font-bold text-[#1a1a1a]">All Matches</h4>
          <span className="text-[10px] text-[#94a3b8]">{jobs.length} results</span>
        </div>
        <div className="space-y-2">
          {jobs.map((j) => (
            <div
              key={j.company + j.role}
              className="flex items-center justify-between p-2.5 rounded-md border border-[#f0f1f3] hover:bg-[#f9fafb]"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#e8edf2] flex items-center justify-center text-[10px] font-bold text-[#64748b]">
                  {j.company[0]}
                </div>
                <div>
                  <p className="text-[12px] font-semibold text-[#1a1a1a]">{j.role}</p>
                  <p className="text-[10px] text-[#94a3b8]">
                    {j.company} · {j.loc}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-semibold text-[#10b981]">{j.match}</span>
                <div className="h-6 px-2.5 rounded bg-[#f0f1f3] flex items-center">
                  <span className="text-[9px] font-medium text-[#64748b]">Add to Board</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </BrowserMockup>
  );
}

/* ── Categorized Kanban mockup (step 3) ── */
function CategorizedKanban() {
  const cols = [
    {
      title: "Favorites",
      color: "#f59e0b",
      cards: [
        { company: "Google", role: "Software Engineer" },
        { company: "Stripe", role: "Frontend Dev" },
      ],
    },
    {
      title: "Applied",
      color: "#3b82f6",
      cards: [
        { company: "Meta", role: "Product Designer" },
        { company: "Shopify", role: "Backend Eng" },
      ],
    },
    {
      title: "Interview",
      color: "#10b981",
      cards: [{ company: "Netflix", role: "Senior SWE" }],
    },
  ];

  return (
    <BrowserMockup className="w-full">
      <div className="bg-[#fafbfc] p-4">
        <div className="grid grid-cols-3 gap-3">
          {cols.map((col) => (
            <div key={col.title}>
              <div className="flex items-center gap-1.5 mb-2">
                <span className="w-2 h-2 rounded-full" style={{ background: col.color }} />
                <span className="text-[10px] font-bold text-[#1a1a1a] uppercase tracking-wide">
                  {col.title}
                </span>
              </div>
              <div className="space-y-1.5">
                {col.cards.map((c) => (
                  <div
                    key={c.company + c.role}
                    className="bg-white rounded border border-[#e5e7eb] p-2 shadow-sm"
                  >
                    <p className="text-[10px] font-semibold text-[#1a1a1a]">{c.role}</p>
                    <p className="text-[9px] text-[#94a3b8]">{c.company}</p>
                    <span
                      className="inline-block mt-1 w-full h-1 rounded-full"
                      style={{ background: col.color }}
                    />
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

export default function JobApplicationTrackerPage() {
  return (
    <div className="bg-[#F5F7FA] min-h-screen pt-[100px]">
      {/* ─── Hero ─── */}
      <section className="max-w-[780px] mx-auto px-6 text-center pb-6">
        <h1 className="text-[32px] md:text-[44px] font-extrabold text-[#1a1a1a] leading-[1.15] mb-5 tracking-tight">
          Finally the best job application tracker is here to help you track your applications
        </h1>
        <p className="text-[#666] text-[14px] md:text-[15px] max-w-[620px] mx-auto mb-7 leading-relaxed">
          FirstResume Kanban board is the best job application tracker that allows you to track all
          your job applications and put structure in your daily job search process. FirstResume helps
          you manage all the open job opportunities you have, in a single dashboard
        </p>
        <PillButton>Use our job search application for free &nbsp;&rarr;</PillButton>
      </section>

      {/* ─── Screenshot on gradient banner ─── */}
      <section className="relative mt-4">
        {/* gradient band — sits behind & below the screenshot */}
        <div className="absolute inset-x-0 bottom-0 h-[55%]">
          <div className="w-full h-full bg-gradient-to-b from-[#d2dbe6] to-[#b0becf] rounded-t-[32px]" />
        </div>
        <div className="relative max-w-[700px] mx-auto px-6 pb-0">
          <BrowserMockup>
            <KanbanBoard />
          </BrowserMockup>
        </div>
        {/* darker bottom strip */}
        <div className="w-full h-6 bg-[#a4b3c4]" />
      </section>

      {/* ─── Section heading ─── */}
      <section className="max-w-[1000px] mx-auto px-6 pt-20 pb-4">
        <h2 className="text-[24px] md:text-[32px] font-extrabold text-[#1a1a1a] text-center">
          Check How Job Application Tracker Works
        </h2>
      </section>

      {/* ─── Step 1: Create An Account ─── */}
      <section className="max-w-[1000px] mx-auto px-6 py-14">
        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* text */}
          <div className="flex-1 space-y-4 max-w-[380px]">
            <h3 className="text-[22px] md:text-[26px] font-extrabold text-[#1a1a1a]">
              Create An Account
            </h3>
            <p className="text-[#666] text-[14px] leading-relaxed">
              To access the Job Application Tracker, you first need to create an account. Signing up
              is quick and easy—just enter your details, verify your email, and you&apos;re ready to
              go. Once registered, you&apos;ll have full access to organize your job applications
              efficiently.
            </p>
            <PillButton>Start today</PillButton>
          </div>
          {/* images */}
          <div className="flex-1 flex gap-4">
            <SignupFormMockup />
            <PersonIllustration />
          </div>
        </div>
      </section>

      {/* ─── Step 2: Add Jobs To Your Board ─── */}
      <section className="max-w-[1000px] mx-auto px-6 py-14">
        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* image */}
          <div className="flex-1">
            <AllMatchesMockup />
          </div>
          {/* text */}
          <div className="flex-1 space-y-4 max-w-[380px]">
            <h3 className="text-[22px] md:text-[26px] font-extrabold text-[#1a1a1a]">
              Add Jobs To Your Board
            </h3>
            <p className="text-[#666] text-[14px] leading-relaxed">
              Go to your All Matches section and choose the job listings you want to track. Use the
              &lsquo;Add to Board&rsquo; option to include them in your Job Application Tracker
              Board. This will help you keep an organized view of your selected opportunities and
              categorize them later.
            </p>
            <PillButton>Start today</PillButton>
          </div>
        </div>
      </section>

      {/* ─── Step 3: Categorize Your Job Applications ─── */}
      <section className="max-w-[1000px] mx-auto px-6 py-14">
        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* text */}
          <div className="flex-1 space-y-4 max-w-[380px]">
            <h3 className="text-[22px] md:text-[26px] font-extrabold text-[#1a1a1a]">
              Categorize Your Job Applications
            </h3>
            <p className="text-[#666] text-[14px] leading-relaxed">
              Organize the jobs on your Job Application Tracker Board. Mark your favorites, drag
              applied jobs to Applied, and move those with interviews to Interview. Stay on top of
              your job search with ease!
            </p>
            <PillButton>Start today</PillButton>
          </div>
          {/* image */}
          <div className="flex-1">
            <CategorizedKanban />
          </div>
        </div>
      </section>

      {/* ─── Final CTA ─── */}
      <section className="bg-[#eef0f4] py-16 text-center px-6 mt-8">
        <div className="w-12 h-12 rounded-full bg-[#c8cdd5] flex items-center justify-center mx-auto mb-5">
          <svg
            width="18"
            height="18"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            className="text-white"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 12h14M12 5l7 7-7 7"
            />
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
