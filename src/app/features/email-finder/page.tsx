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
  const base =
    "inline-flex items-center px-7 py-3 rounded-full font-semibold text-[14px] transition-colors";
  const styles = {
    dark: "bg-[#1a1a1a] text-white hover:bg-[#333]",
    "outline-black":
      "border border-[#1a1a1a] text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white",
    "outline-white":
      "border border-white text-white hover:bg-white hover:text-[#1a1a1a]",
  };
  return (
    <Link href={href} className={`${base} ${styles[variant]}`}>
      {children}
    </Link>
  );
}

/* ── Email Editor Mockup ── */
function EmailEditorMockup() {
  return (
    <div className="bg-white rounded-xl shadow-[0_4px_32px_rgba(0,0,0,0.10)] border border-[#e0e4ea] max-w-[560px] mx-auto overflow-hidden">
      <div className="p-6 space-y-4">
        <div>
          <label className="text-[13px] text-[#555] font-medium block mb-1">
            Email subject
          </label>
          <div className="h-9 rounded border border-[#e0e4ea] bg-[#f9fafb] px-3 flex items-center">
            <span className="text-[13px] text-[#1a1a1a]">Opportunities</span>
          </div>
        </div>
        <div>
          <label className="text-[13px] text-[#555] font-medium block mb-1">
            Email body
          </label>
          <div className="rounded border border-[#e0e4ea] bg-[#f9fafb] p-3 min-h-[220px]">
            <p className="text-[12px] text-[#333] leading-[1.7] whitespace-pre-wrap">
{`Hello,
I checked your website and social profiles recently and I came across your job posting regarding the {{JOB_TITLE}} at {{JOB_LOCATION}}.

I am interested in applying my knowledge in a real project in {{COMPANY_NAME}} where I will learn a lot of great things! I would be interested to learn if you have opportunities relative to my profile.

I have attached my resume to let you learn more about me.

I would love to talk to you in detail. Let me know your availability for the coming weeks.

Thanks,
{{USER_FIRSTNAME}} {{USER_LASTNAME}}`}
            </p>
          </div>
        </div>
        <div>
          <div className="h-9 w-20 rounded bg-[#3b82f6] flex items-center justify-center cursor-pointer">
            <span className="text-white text-[13px] font-semibold">Save</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Email Response Mockup ── */
function EmailResponseMockup() {
  return (
    <div className="bg-white rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.08)] border border-[#e0e4ea] max-w-[640px] mx-auto overflow-hidden">
      {/* Header */}
      <div className="px-5 py-3 border-b border-[#e5e7eb] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-[14px] font-semibold text-[#1a1a1a]">
            Re: Interested to learn more!
          </span>
          <span className="text-[11px] text-[#94a3b8]">3</span>
          <span className="text-[11px] text-[#94a3b8]">—</span>
        </div>
        <div className="flex items-center gap-2">
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#94a3b8" strokeWidth="1.5"><path d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2z"/></svg>
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#94a3b8" strokeWidth="1.5"><path d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"/></svg>
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#94a3b8" strokeWidth="1.5"><path d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8"/></svg>
        </div>
      </div>

      {/* From line */}
      <div className="px-5 py-3 border-b border-[#e5e7eb] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#e8edf2] flex items-center justify-center">
            <span className="text-[11px] font-bold text-[#64748b]">J</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[13px] font-semibold text-[#1a1a1a]">
                Jobs got
              </span>
              <div className="w-[80px] h-[14px] rounded bg-[#ef4444]" />
            </div>
            <span className="text-[11px] text-[#94a3b8]">to Dominic...</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[11px] text-[#94a3b8]">
            3:54 p.m. (1 hour ago)
          </span>
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#94a3b8" strokeWidth="1.5"><path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></svg>
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#94a3b8" strokeWidth="1.5"><path d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"/></svg>
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#94a3b8" strokeWidth="1.5"><circle cx="12" cy="6" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="18" r="1.5"/></svg>
        </div>
      </div>

      {/* Body */}
      <div className="px-5 py-4">
        <p className="text-[13px] text-[#333] leading-relaxed">
          Hi Dominic, Thank you for taking the time to apply for this role. I
          appreciate the extra effort you have put in to reach out directly to
          ourselves. It has made you stand out from the large amount of
          applications we have received.
        </p>
        <div className="w-full h-[16px] rounded bg-[#ef4444] mt-3" />
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════ */

export default function EmailFinderPage() {
  return (
    <div className="bg-[#F5F7FA] min-h-screen pt-[100px]">
      {/* ─── Hero ─── */}
      <section className="max-w-[900px] mx-auto px-6 text-center pb-8">
        <h1 className="text-[36px] md:text-[48px] font-extrabold text-[#1a1a1a] leading-[1.12] mb-6">
          Find the best email to contact a company for a specific job
        </h1>
        <p className="text-[#555] text-[16px] md:text-[18px] max-w-[680px] mx-auto mb-8 leading-relaxed">
          Trying to find the email of a recruiter for a job? For every job that
          matches your profile FirstResume will find the best email to contact
        </p>
        <PillButton>
          Let&apos;s Get Started your automatic job applications! &nbsp;&rarr;
        </PillButton>
      </section>

      {/* ─── Email Editor Mockup ─── */}
      <section className="max-w-[700px] mx-auto px-6 pb-8">
        <EmailEditorMockup />
      </section>

      {/* ─── Info Bar (blue-gray gradient) ─── */}
      <section className="bg-gradient-to-r from-[#d2dbe6] to-[#b8c5d3] py-6 border-y border-[#c5cdd8]">
        <div className="text-center max-w-[600px] mx-auto px-6">
          <p className="text-[14px] md:text-[15px] text-[#1a1a1a] font-semibold mb-1">
            Use variables to create fully personalised emails
          </p>
          <p className="text-[13px] md:text-[14px] text-[#444] font-medium">
            Approaching every company with a different email.
          </p>
        </div>
      </section>

      {/* ─── Social Proof ─── */}
      <section className="max-w-[800px] mx-auto px-6 py-12 text-center">
        <p className="text-[15px] text-[#555] mb-8">
          Find below a response one of our users received recently :)
        </p>
        <EmailResponseMockup />
        <p className="text-[16px] font-bold text-[#1a1a1a] mt-8">
          Our users have super powers!
        </p>
      </section>

      {/* ─── Section: text LEFT, cards RIGHT ─── */}
      <section className="max-w-[1100px] mx-auto px-6 py-16">
        <p className="text-[12px] text-[#94a3b8] font-medium mb-1 tracking-wide">
          Looking for an Automatic Job applier to auto-fill job application
          forms?
        </p>
        <div className="flex flex-col md:flex-row gap-12 items-start mt-4">
          {/* Left */}
          <div className="flex-1 max-w-[420px]">
            <h2 className="text-[24px] md:text-[32px] font-extrabold text-[#1a1a1a] leading-tight mb-8">
              How Email Templates Can Help You Get Closer To Your Dream Job
            </h2>
            <div className="space-y-4 mb-8">
              {[
                "Using our pre-made and tested templates you start getting responses from companies",
                "You can send fully personalised emails using our email variables like {{ this }}",
                "In your dashboard your can track email open ratio, and optimize your emails.",
              ].map((text, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded border border-[#d1d5db] mt-0.5 flex-shrink-0" />
                  <p className="text-[14px] text-[#555] leading-relaxed">
                    {text}
                  </p>
                </div>
              ))}
            </div>
            <PillButton variant="outline-black">Start today</PillButton>
          </div>

          {/* Right: 3 cards */}
          <div className="flex-1 max-w-[520px]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Center card (spans full width on mobile, left column) */}
              <div className="bg-white border border-[#e5e7eb] rounded-xl p-6 shadow-sm md:row-span-2">
                <div className="w-10 h-10 rounded-full bg-[#e8edf2] flex items-center justify-center mb-4">
                  <svg
                    width="20"
                    height="20"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="#555"
                    strokeWidth={2}
                  >
                    <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h4 className="font-bold text-[15px] text-[#1a1a1a] mb-2">
                  Send daily emails
                </h4>
                <p className="text-[#666] text-[13px] leading-relaxed">
                  FirstResume collects jobs and finds the email of the company
                  automatically. Then using your own email template for a
                  specific job search, FirstResume sends your email and your CV
                  attached.
                </p>
              </div>

              {/* Top right card */}
              <div className="bg-white border border-[#e5e7eb] rounded-xl p-5 shadow-sm">
                <div className="w-9 h-9 rounded-lg bg-[#f97316] flex items-center justify-center mb-3">
                  <svg
                    width="18"
                    height="18"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="white"
                    strokeWidth={2}
                  >
                    <path d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                  </svg>
                </div>
                <h4 className="font-bold text-[14px] text-[#1a1a1a] mb-1.5">
                  Stand out between candidates
                </h4>
                <p className="text-[#666] text-[12px] leading-relaxed">
                  Keep track of all the important KPIs in your organization
                  across departments, employees, projects, and campaigns.
                </p>
              </div>

              {/* Bottom right card */}
              <div className="bg-white border border-[#e5e7eb] rounded-xl p-5 shadow-sm">
                <div className="w-9 h-9 rounded-lg bg-[#e8edf2] flex items-center justify-center mb-3">
                  <svg
                    width="18"
                    height="18"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="#555"
                    strokeWidth={2}
                  >
                    <path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </div>
                <h4 className="font-bold text-[14px] text-[#1a1a1a] mb-1.5">
                  Write unique emails
                </h4>
                <p className="text-[#666] text-[12px] leading-relaxed">
                  Using FirstResume you can fully optimize your writing, testing
                  various email templates and A/B testing them.
                </p>
              </div>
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
          FirstResume users get in average 50% more interviews and they spend 10
          hours less per week. Start automating your job search today.
        </p>
        <PillButton variant="outline-white">Start Free Trial</PillButton>
        <p className="text-[#94a3b8] text-[12px] mt-3">
          No credit card required
        </p>
      </section>

      {/* ─── Final CTA ─── */}
      <section className="bg-[#eef0f4] py-16 text-center px-6">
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
