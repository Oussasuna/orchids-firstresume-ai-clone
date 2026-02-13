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

/* ── Question Answering Dashboard Mockup ── */
function QADashboardMockup() {
  return (
    <BrowserMockup className="w-full max-w-[720px] mx-auto">
      <div className="p-4 space-y-3 text-[11px]">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-[#2563eb] text-[10px]">&larr; Back to all clients</span>
            <div className="flex items-center gap-2">
              <select className="text-[10px] border border-[#e0e4ea] rounded px-2 py-1 bg-white">
                <option>Jobs</option>
              </select>
              <div className="h-6 w-32 rounded border border-[#e0e4ea] bg-[#f9fafb] px-2 flex items-center">
                <span className="text-[9px] text-[#94a3b8]">Search by question text</span>
              </div>
            </div>
          </div>
          <span className="text-[10px] font-bold text-[#1a1a1a] bg-[#f0f0f0] px-2 py-0.5 rounded">12/6</span>
        </div>

        {/* Toggle & per-page */}
        <div className="flex items-center justify-between border-b border-[#e5e7eb] pb-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-4 rounded-full bg-[#2563eb] relative">
              <div className="absolute right-0.5 top-0.5 w-3 h-3 rounded-full bg-white" />
            </div>
            <span className="text-[10px] text-[#555]">Show and edit saved answers</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-[10px] text-[#555]">Questions per page</span>
            <select className="text-[9px] border border-[#e0e4ea] rounded px-1 py-0.5 bg-white">
              <option>10</option>
            </select>
          </div>
        </div>

        {/* Question 4 */}
        <div className="bg-[#fafbfc] rounded border border-[#e5e7eb] p-3 space-y-2">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="font-semibold text-[#1a1a1a] text-[11px]">4. What is your current notice period/availability?</span>
            <div className="flex items-center gap-3 text-[9px]">
              <span className="text-[#888]">&#8853; Last Approved At: February 3, 2024</span>
              <span className="text-[#2563eb]">&#10022; Approved 1 time</span>
              <span className="text-[#2563eb] underline cursor-pointer">Show Similar</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex-1 h-7 rounded border border-[#e0e4ea] bg-white px-3 flex items-center">
              <span className="text-[10px] text-[#1a1a1a]">Available immediately</span>
            </div>
            <div className="w-6 h-6 rounded bg-[#e8edf2] flex items-center justify-center text-[#555] text-[12px] cursor-pointer">+</div>
          </div>
        </div>

        {/* Question 5 with AI popup */}
        <div className="bg-[#fafbfc] rounded border border-[#e5e7eb] p-3 space-y-2 relative">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="font-semibold text-[#1a1a1a] text-[11px]">5. How much notice do you need for your current position (in weeks)?</span>
            <div className="flex items-center gap-3 text-[9px]">
              <span className="text-[#888]">&#8853; Last Approved: February 3, 2024</span>
              <span className="text-[#2563eb]">&#10022; Approved</span>
            </div>
          </div>
          {/* AI popup */}
          <div className="absolute right-3 top-1 bg-[#2563eb] text-white rounded-lg px-3 py-2 text-[9px] shadow-lg max-w-[160px] leading-snug z-10">
            <p className="font-semibold mb-0.5">Use AI-generated answering!</p>
            <p className="opacity-90">Improve the quality of your answers</p>
          </div>
        </div>
      </div>
    </BrowserMockup>
  );
}

/* ═══════════════════════════════════════════════════════ */

export default function AiQuestionAnsweringPage() {
  return (
    <div className="bg-[#F5F7FA] min-h-screen pt-[100px]">
      {/* ─── Hero ─── */}
      <section className="max-w-[780px] mx-auto px-6 text-center pb-10">
        <h1 className="text-[32px] md:text-[44px] font-extrabold text-[#1a1a1a] leading-[1.15] mb-5 tracking-tight">
          Automate Question answering in job applications using AI.
        </h1>
        <p className="text-[#555] text-[14px] md:text-[15px] max-w-[620px] mx-auto mb-7 leading-relaxed">
          Use our &#10022; AI question answering feature to automatically generate answers to
          company&apos;s questions based on your resume, past answers and similar questions.
        </p>
        <PillButton>
          Let&apos;s Get Started your automatic job applications! &nbsp;&rarr;
        </PillButton>
      </section>

      {/* Screenshot on gradient banner */}
      <section className="relative">
        <div className="absolute inset-x-0 bottom-0 h-[55%]">
          <div className="w-full h-full bg-gradient-to-b from-[#d2dbe6] to-[#b0becf] rounded-t-[32px]" />
        </div>
        <div className="relative max-w-[740px] mx-auto px-6 pb-0">
          <QADashboardMockup />
        </div>
        <div className="w-full h-6 bg-[#a4b3c4]" />
      </section>

      {/* ─── Info Bar ─── */}
      <section className="bg-[#eef0f4] py-5 border-y border-[#dde1e8]">
        <p className="text-center text-[14px] md:text-[15px] text-[#1a1a1a] font-medium max-w-[700px] mx-auto px-6">
          Not sure how to use our AI answering automation? Contact our team to learn more.
        </p>
      </section>

      {/* ─── Section: text LEFT, card RIGHT ─── */}
      <section className="max-w-[1000px] mx-auto px-6 py-20">
        <p className="text-[12px] text-[#94a3b8] font-medium mb-2 tracking-wide">
          Not sure how to mass-answer job application questions? Check below
        </p>
        <div className="flex flex-col md:flex-row gap-12 items-start">
          {/* Left */}
          <div className="flex-1 max-w-[460px]">
            <h2 className="text-[24px] md:text-[32px] font-extrabold text-[#1a1a1a] leading-tight mb-8">
              Use Artificial Intelligence To Answer Any Question
            </h2>
            <div className="space-y-5 mb-8">
              {[
                "1) Click the button that automatically fills the input with our AI generated answer",
                "2) In the background FirstResume will search your previous questions and answers as well as your CV/Resume",
                "3) With a single click you can answer the question and submit the job application",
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
                Tired of answering the same questions?
              </h3>
              <p className="text-[13px] text-[#666] leading-relaxed">
                Use our innovative technology to automatically answer questions based on your
                experience and previous questions. This way you will be able to submit more job
                applications and get your next interview super fast!
              </p>
            </div>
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
