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

/* ── CV Builder Hero Illustration ── */
function CVBuilderIllustration() {
  return (
    <div className="relative w-full max-w-[420px] mx-auto">
      {/* Blue gradient background */}
      <div className="bg-gradient-to-br from-[#60a5fa] to-[#3b82f6] rounded-2xl p-6 relative overflow-hidden">
        {/* Title + pen icon */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-white text-[22px] font-extrabold leading-tight">AI CV<br />Builder</h3>
          </div>
          <div className="w-10 h-10 flex items-center justify-center">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-white transform -rotate-45">
              <path d="M12 20h9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>
        </div>

        {/* CV card */}
        <div className="bg-white rounded-lg p-4 shadow-md">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-[#e0e7ff] flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <div>
              <p className="text-[12px] font-bold text-[#1a1a1a]">John Doe</p>
              <p className="text-[9px] text-[#888]">Software Engineer</p>
            </div>
          </div>
          <div className="space-y-2">
            {["Summary", "Experience", "Work Experience", "Education"].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#3b82f6]" />
                <span className="text-[10px] text-[#555]">{s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════ */

export default function AiCvBuilderPage() {
  return (
    <div className="bg-[#F5F7FA] min-h-screen pt-[100px]">
      {/* ─── Hero (split layout) ─── */}
      <section className="max-w-[1100px] mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          {/* Left */}
          <div className="flex-1 max-w-[520px]">
            <h1 className="text-[32px] md:text-[44px] font-extrabold text-[#1a1a1a] leading-[1.12] mb-5 tracking-tight">
              AI CV Builder that helps you get hired at the top companies
            </h1>
            <p className="text-[#555] text-[14px] md:text-[16px] mb-8 leading-relaxed max-w-[440px]">
              Professionally designed templates, AI features, and a fully automated platform
              optimized for job applications that beat applicant tracking systems (ATS).
            </p>
            <PillButton>Sign up for free</PillButton>
          </div>

          {/* Right */}
          <div className="flex-1 flex justify-center">
            <CVBuilderIllustration />
          </div>
        </div>
      </section>

      {/* ─── Steps heading ─── */}
      <section className="max-w-[1000px] mx-auto px-6 pt-10 pb-6">
        <h2 className="text-[24px] md:text-[32px] font-extrabold text-[#1a1a1a] text-center">
          Build Your Resume In Four Easy Steps
        </h2>
      </section>

      {/* ─── Sub-section 1: text LEFT, screenshot RIGHT ─── */}
      <section className="max-w-[1000px] mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row gap-10 items-center">
          <div className="flex-1 max-w-[400px]">
            <h3 className="text-[20px] md:text-[24px] font-bold text-[#1a1a1a] mb-3">
              Choose Your Template
            </h3>
            <p className="text-[14px] text-[#555] leading-relaxed mb-6">
              Pick from a variety of professional and modern resume templates that suit your
              industry and experience level.
            </p>
            <PillButton>Start today</PillButton>
          </div>
          <div className="flex-1">
            <StepScreenshot label="Template selection grid — multiple resume template previews with &quot;John Doe&quot; resume in detail" />
          </div>
        </div>
      </section>

      {/* ─── Sub-section 2: text LEFT, screenshot RIGHT ─── */}
      <section className="max-w-[1000px] mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row gap-10 items-center">
          <div className="flex-1 max-w-[400px]">
            <h3 className="text-[20px] md:text-[24px] font-bold text-[#1a1a1a] mb-3">
              Review And Edit
            </h3>
            <p className="text-[14px] text-[#555] leading-relaxed mb-6">
              Double-check your information for accuracy and clarity. Make sure everything looks
              great and reads smoothly.
            </p>
            <PillButton>Start today</PillButton>
          </div>
          <div className="flex-1">
            <StepScreenshot label="Resume editor interface with editable fields and &quot;John Doe&quot; preview on the right" />
          </div>
        </div>
      </section>

      {/* ─── Sub-section 3: screenshot LEFT, text RIGHT ─── */}
      <section className="max-w-[1000px] mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row-reverse gap-10 items-center">
          <div className="flex-1 max-w-[400px]">
            <h3 className="text-[20px] md:text-[24px] font-bold text-[#1a1a1a] mb-3">
              Download And Share
            </h3>
            <p className="text-[14px] text-[#555] leading-relaxed mb-6">
              Export your resume in PDF format and start applying to jobs right away, confident
              that you&apos;re making a great first impression.
            </p>
            <PillButton>Start today</PillButton>
          </div>
          <div className="flex-1">
            <StepScreenshot label="Download/export screen with multiple resume versions and PDF export options" />
          </div>
        </div>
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
