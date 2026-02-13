import Link from "next/link";

/* ── Shared UI ── */
function PillButton({
  children,
  href = "https://app.firstresume.ai",
  variant = "dark",
}: {
  children: React.ReactNode;
  href?: string;
  variant?: "dark" | "outline-black" | "outline-white";
}) {
  const base = "inline-flex items-center px-7 py-3 rounded-full font-semibold text-[14px] transition-colors";
  const styles = {
    dark: "bg-[#1a1a1a] text-white hover:bg-[#333]",
    "outline-black": "border border-[#1a1a1a] text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white",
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

/* ── Sparkle icon ── */
function Sparkle() {
  return (
    <svg className="w-5 h-5 text-[#f59e0b] inline-block mr-1" viewBox="0 0 20 20" fill="currentColor">
      <path d="M10 2l1.5 4.5L16 8l-4.5 1.5L10 14l-1.5-4.5L4 8l4.5-1.5L10 2z" />
      <path d="M15 12l.75 2.25L18 15l-2.25.75L15 18l-.75-2.25L12 15l2.25-.75L15 12z" opacity="0.7" />
    </svg>
  );
}

/* ── CV Checker Dashboard Mockup ── */
function CVCheckerMockup() {
  return (
    <BrowserMockup className="w-full max-w-[720px] mx-auto">
      <div className="p-5 flex gap-4">
        {/* Left sidebar */}
        <div className="w-[160px] flex-shrink-0 space-y-3">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-5 h-5 rounded bg-[#1a1a1a]" />
            <span className="text-[10px] font-bold">firstresume</span>
          </div>
          <div className="text-[10px] text-[#64748b] space-y-2">
            <div className="bg-[#e8edf2] rounded px-2 py-1.5 font-semibold text-[#1a1a1a]">CV Checker</div>
            <div className="px-2">Dashboard</div>
            <div className="px-2">My CVs</div>
            <div className="px-2">Settings</div>
          </div>
        </div>
        {/* Main content */}
        <div className="flex-1 space-y-4">
          <h4 className="text-[12px] font-bold text-[#1a1a1a]">Analyze your CV for weaknesses &gt;</h4>
          {/* Score circles */}
          <div className="flex gap-6 items-center">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full border-4 border-[#22c55e] flex items-center justify-center">
                <span className="text-[14px] font-bold text-[#22c55e]">85</span>
              </div>
              <span className="text-[8px] text-[#888] mt-1 block">Overall</span>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 rounded-full border-4 border-[#eab308] flex items-center justify-center">
                <span className="text-[12px] font-bold text-[#eab308]">72</span>
              </div>
              <span className="text-[8px] text-[#888] mt-1 block">ATS</span>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 rounded-full border-4 border-[#22c55e] flex items-center justify-center">
                <span className="text-[12px] font-bold text-[#22c55e]">91</span>
              </div>
              <span className="text-[8px] text-[#888] mt-1 block">Format</span>
            </div>
          </div>
          {/* Progress bars */}
          <div className="space-y-2">
            {[
              { label: "Contact Info", pct: 100, color: "#22c55e" },
              { label: "Work Experience", pct: 85, color: "#22c55e" },
              { label: "Skills Section", pct: 70, color: "#eab308" },
              { label: "Education", pct: 90, color: "#22c55e" },
            ].map((m) => (
              <div key={m.label} className="flex items-center gap-2">
                <span className="text-[9px] text-[#555] w-24 flex-shrink-0">{m.label}</span>
                <div className="flex-1 h-2 bg-[#e8edf2] rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${m.pct}%`, backgroundColor: m.color }} />
                </div>
                <span className="text-[9px] text-[#555] w-8 text-right">{m.pct}%</span>
              </div>
            ))}
          </div>
          {/* Recommendations panel */}
          <div className="bg-[#f9fafb] rounded border border-[#e5e7eb] p-3">
            <span className="text-[10px] font-semibold text-[#1a1a1a] block mb-2">Recommendations</span>
            <div className="space-y-1.5">
              {["Add more quantifiable achievements", "Include relevant keywords for ATS", "Improve skills section formatting"].map((r) => (
                <div key={r} className="flex items-start gap-1.5">
                  <span className="text-[#eab308] text-[10px] mt-0.5">&#9679;</span>
                  <span className="text-[9px] text-[#666]">{r}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </BrowserMockup>
  );
}

/* ── Step screenshot placeholders ── */
function StepScreenshot({ label }: { label: string }) {
  return (
    <BrowserMockup className="w-full max-w-[480px]">
      <div className="h-[220px] bg-gradient-to-br from-[#f0f4f8] to-[#e2e8f0] flex items-center justify-center p-4">
        <span className="text-[12px] text-[#94a3b8] text-center">{label}</span>
      </div>
    </BrowserMockup>
  );
}

/* ═══════════════════════════════════════════════════════ */

export default function AiCvCheckerPage() {
  return (
    <div className="bg-[#F5F7FA] min-h-screen pt-[100px]">
      {/* ─── Hero ─── */}
      <section className="max-w-[780px] mx-auto px-6 text-center pb-10">
        <h1 className="text-[32px] md:text-[44px] font-extrabold text-[#1a1a1a] leading-[1.15] mb-5 tracking-tight">
          Best AI CV checker to improve your resume with AI
        </h1>
        <p className="text-[#555] text-[14px] md:text-[15px] max-w-[620px] mx-auto mb-7 leading-relaxed">
          Use our AI CV checker to improve your resume, make it ATS friendly and get more interviews.
        </p>
        <PillButton>
          Check your CV score with AI &nbsp;&rarr;
        </PillButton>
      </section>

      {/* Screenshot on gradient banner */}
      <section className="relative">
        <div className="absolute inset-x-0 bottom-0 h-[55%]">
          <div className="w-full h-full bg-gradient-to-b from-[#d2dbe6] to-[#b0becf] rounded-t-[32px]" />
        </div>
        <div className="relative max-w-[740px] mx-auto px-6 pb-0">
          <CVCheckerMockup />
        </div>
        <div className="w-full h-6 bg-[#a4b3c4]" />
      </section>

      {/* ─── Info Bar ─── */}
      <section className="bg-[#eef0f4] py-5 border-y border-[#dde1e8]">
        <p className="text-center text-[14px] md:text-[15px] text-[#1a1a1a] font-medium max-w-[700px] mx-auto px-6">
          Not sure if your CV is good? Use our AI Checker to find your weaknesses
        </p>
      </section>

      {/* ─── Section: text LEFT, card RIGHT ─── */}
      <section className="max-w-[1000px] mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row gap-12 items-start">
          {/* Left */}
          <div className="flex-1 max-w-[460px]">
            <h2 className="text-[24px] md:text-[32px] font-extrabold text-[#1a1a1a] leading-tight mb-8">
              Use Our AI CV Checker For Free
            </h2>
            <div className="space-y-5 mb-8">
              {[
                "Upload your CV (one or multiple versions of your resume) in our automated AI checker",
                "FirstResume will scan your CV and identify if it follows the best practices and if it is ATS friendly",
                "FirstResume will use AI to provide targeted recommendations for your resume to make it ATS friendly and get you interviews",
                "Once you finalize your CV and ensure that you have a high score in our AI CV Checker, set this CV as your default CV and start automating your job applications with AI",
              ].map((item, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <svg className="w-5 h-5 flex-shrink-0 mt-0.5 text-[#94a3b8]" viewBox="0 0 20 20" fill="currentColor">
                    <rect x="2" y="2" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1" fill="none" />
                    <path d="M6 10l3 3 5-5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <p className="text-[14px] text-[#555] leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
            <PillButton variant="outline-black">Start today</PillButton>
          </div>

          {/* Right: card */}
          <div className="flex-1 max-w-[400px]">
            <div className="bg-white border border-[#e5e7eb] rounded-xl p-6 shadow-sm">
              <div className="mb-4">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="1.5">
                  <line x1="8" y1="6" x2="21" y2="6" />
                  <line x1="8" y1="12" x2="21" y2="12" />
                  <line x1="8" y1="18" x2="21" y2="18" />
                  <line x1="3" y1="6" x2="3.01" y2="6" strokeWidth="2" strokeLinecap="round" />
                  <line x1="3" y1="12" x2="3.01" y2="12" strokeWidth="2" strokeLinecap="round" />
                  <line x1="3" y1="18" x2="3.01" y2="18" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <h3 className="text-[16px] font-bold text-[#1a1a1a] mb-3 leading-snug">
                Tired of applying and getting ghosted?
              </h3>
              <p className="text-[13px] text-[#666] leading-relaxed">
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
      </section>

      {/* ─── Steps heading ─── */}
      <section className="max-w-[1000px] mx-auto px-6 pb-6">
        <h2 className="text-[24px] md:text-[32px] font-extrabold text-[#1a1a1a] text-center">
          Check How Our AI CV Checker Works:
        </h2>
      </section>

      {/* ─── Sub-section 1: text LEFT, screenshot RIGHT ─── */}
      <section className="max-w-[1000px] mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row gap-10 items-center">
          <div className="flex-1 max-w-[420px]">
            <h3 className="text-[20px] md:text-[24px] font-bold text-[#1a1a1a] mb-3">
              <Sparkle />Upload Your CV With One Click
            </h3>
            <p className="text-[14px] text-[#555] leading-relaxed">
              Boost your job prospects by uploading your CV into our AI CV checker for instant, automated feedback and optimization.
            </p>
          </div>
          <div className="flex-1">
            <StepScreenshot label="CV upload interface with drag-and-drop area, file selector, and supported formats" />
          </div>
        </div>
      </section>

      {/* ─── Sub-section 2: screenshot LEFT, text RIGHT ─── */}
      <section className="max-w-[1000px] mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row-reverse gap-10 items-center">
          <div className="flex-1 max-w-[420px]">
            <h3 className="text-[20px] md:text-[24px] font-bold text-[#1a1a1a] mb-3">
              <Sparkle />Scan Your CV With AI
            </h3>
            <p className="text-[14px] text-[#555] leading-relaxed">
              Let FirstResume AI CV checker analyze your resume, ensuring it checks best practices and is fully optimized for ATS compatibility.
            </p>
          </div>
          <div className="flex-1">
            <StepScreenshot label="AI scanning process with progress indicators, checklist items being verified" />
          </div>
        </div>
      </section>

      {/* ─── Sub-section 3: text LEFT, screenshot RIGHT ─── */}
      <section className="max-w-[1000px] mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row gap-10 items-center">
          <div className="flex-1 max-w-[420px]">
            <h3 className="text-[20px] md:text-[24px] font-bold text-[#1a1a1a] mb-3">
              <Sparkle />AI Recommends, You Improve!
            </h3>
            <p className="text-[14px] text-[#555] leading-relaxed">
              FirstResume AI CV checker delivers targeted recommendations to optimize your resume for ATS compatibility and boost your chances of landing interviews.
            </p>
          </div>
          <div className="flex-1">
            <StepScreenshot label="Recommendations list with specific improvement suggestions and priority indicators" />
          </div>
        </div>
      </section>

      {/* ─── Sub-section 4: screenshot LEFT, text RIGHT ─── */}
      <section className="max-w-[1000px] mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row-reverse gap-10 items-center">
          <div className="flex-1 max-w-[420px]">
            <h3 className="text-[20px] md:text-[24px] font-bold text-[#1a1a1a] mb-3">
              <Sparkle />Set Your Optimized CV As Default
            </h3>
            <p className="text-[14px] text-[#555] leading-relaxed">
              Once your CV is optimized and scores high in our AI CV checker, set it as your default and let AI streamline your job applications effortlessly!
            </p>
          </div>
          <div className="flex-1">
            <StepScreenshot label="Optimized CV with high score badge and &quot;Set as Default&quot; button highlighted" />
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
