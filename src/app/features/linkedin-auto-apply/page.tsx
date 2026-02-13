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

/* ── Logo Connection Illustration ── */
function LogoConnectionIllustration() {
  return (
    <div className="bg-[#f0f2f5] rounded-2xl py-16 px-8 max-w-[600px] mx-auto flex items-center justify-center gap-0">
      {/* FirstResume Logo Icon */}
      <div className="w-[80px] h-[80px] rounded-full bg-[#1a1a1a] flex items-center justify-center flex-shrink-0">
        <span className="text-white text-[24px] font-extrabold">FR</span>
      </div>

      {/* Dotted line with arrows */}
      <div className="flex-1 max-w-[160px] relative flex items-center justify-center mx-4">
        <div className="w-full border-t-2 border-dashed border-[#94a3b8]" />
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          className="absolute left-1/4"
        >
          <path
            d="M5 12h14M15 8l4 4-4 4"
            stroke="#94a3b8"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          className="absolute right-1/4"
        >
          <path
            d="M19 12H5M9 16l-4-4 4-4"
            stroke="#94a3b8"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* LinkedIn Logo */}
      <div className="w-[100px] h-[100px] rounded-xl bg-[#0077B5] flex items-center justify-center flex-shrink-0">
        <span className="text-white text-[48px] font-bold leading-none">
          in
        </span>
      </div>
    </div>
  );
}

/* ── Dashboard Mockups ── */
function AllMatchesMockup() {
  return (
    <BrowserMockup className="w-full max-w-[480px]">
      <div className="flex min-h-[260px]">
        <div className="w-[110px] bg-[#fafbfc] border-r border-[#e5e7eb] py-3 px-2 flex-shrink-0">
          <div className="flex items-center gap-1.5 mb-4">
            <div className="w-4 h-4 rounded bg-[#1a1a1a]" />
            <span className="text-[8px] font-bold text-[#1a1a1a]">firstresume</span>
          </div>
          {["All Matches", "Board", "Analytics", "Settings"].map((item, i) => (
            <div key={item} className={`text-[8px] py-1 px-1.5 rounded mb-0.5 ${i === 0 ? "bg-[#e8edf2] font-semibold text-[#1a1a1a]" : "text-[#64748b]"}`}>
              {item}
            </div>
          ))}
        </div>
        <div className="flex-1 p-3 overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-[10px] font-bold text-[#1a1a1a]">All Matches</h4>
            <div className="flex items-center gap-1">
              <span className="text-[7px] px-1.5 py-0.5 rounded bg-[#dbeafe] text-[#2563eb] font-medium">Pending automation</span>
            </div>
          </div>
          <div className="space-y-2">
            {[
              { company: "TechCorp", role: "Frontend Dev", tag: "Extension Supported" },
              { company: "DataFlow", role: "React Engineer", tag: "Extension Supported" },
              { company: "CloudBase", role: "UI Developer", tag: "Extension Supported" },
            ].map((job, i) => (
              <div key={i} className="flex items-center justify-between py-1.5 px-2 border border-[#e5e7eb] rounded text-[8px]">
                <div>
                  <span className="font-semibold text-[#1a1a1a]">{job.company}</span>
                  <span className="text-[#64748b] ml-2">{job.role}</span>
                </div>
                <span className="text-[7px] px-1.5 py-0.5 rounded bg-[#dcfce7] text-[#16a34a] font-medium">{job.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </BrowserMockup>
  );
}

function SetupInstructionsMockup() {
  return (
    <BrowserMockup className="w-full max-w-[480px]">
      <div className="p-5 min-h-[260px]">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-[8px] px-2 py-0.5 rounded bg-[#dcfce7] text-[#16a34a] font-medium">Extension Supported</span>
          <h4 className="text-[11px] font-bold text-[#1a1a1a]">Setup Instructions</h4>
        </div>
        <div className="space-y-3">
          <div className="p-3 bg-[#f9fafb] rounded border border-[#e5e7eb]">
            <p className="text-[9px] text-[#555] leading-relaxed">
              <span className="font-semibold text-[#1a1a1a]">Step 1:</span> Install the FirstResume Chrome Extension from the Web Store.
            </p>
          </div>
          <div className="p-3 bg-[#f9fafb] rounded border border-[#e5e7eb]">
            <p className="text-[9px] text-[#555] leading-relaxed">
              <span className="font-semibold text-[#1a1a1a]">Step 2:</span> Make sure you are logged in to LinkedIn in your browser.
            </p>
          </div>
          <div className="p-3 bg-[#f9fafb] rounded border border-[#e5e7eb]">
            <p className="text-[9px] text-[#555] leading-relaxed">
              <span className="font-semibold text-[#1a1a1a]">Step 3:</span> Select the job platforms you want to connect.
            </p>
          </div>
          <div className="flex gap-2 mt-2">
            <div className="h-6 px-3 rounded bg-[#3b82f6] flex items-center justify-center">
              <span className="text-white text-[8px] font-semibold">Continue</span>
            </div>
            <div className="h-6 px-3 rounded border border-[#e0e4ea] flex items-center justify-center">
              <span className="text-[#64748b] text-[8px]">Cancel</span>
            </div>
          </div>
        </div>
      </div>
    </BrowserMockup>
  );
}

function ChromeStoreMockup() {
  return (
    <BrowserMockup className="w-full max-w-[480px]">
      <div className="p-5 min-h-[240px]">
        <div className="flex items-center gap-2 mb-4">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="#4285f4" strokeWidth="2" />
            <circle cx="12" cy="12" r="4" fill="#4285f4" />
          </svg>
          <span className="text-[11px] font-semibold text-[#444]">Chrome Web Store</span>
        </div>
        <div className="flex gap-4 items-start">
          <div className="w-[60px] h-[60px] rounded-lg bg-[#1a1a1a] flex items-center justify-center flex-shrink-0">
            <span className="text-white text-[16px] font-extrabold">FR</span>
          </div>
          <div className="flex-1">
            <h4 className="text-[12px] font-bold text-[#1a1a1a] mb-1">FirstResume - Auto Job Apply</h4>
            <p className="text-[9px] text-[#64748b] mb-1">firstresume.ai</p>
            <div className="flex items-center gap-1 mb-2">
              {[1, 2, 3, 4, 5].map((s) => (
                <svg key={s} width="10" height="10" fill={s <= 4 ? "#f59e0b" : "#e5e7eb"} viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
              <span className="text-[8px] text-[#64748b] ml-1">4.2 (128)</span>
            </div>
            <div className="h-7 px-4 rounded bg-[#1a73e8] flex items-center justify-center w-fit">
              <span className="text-white text-[10px] font-semibold">Add to Chrome</span>
            </div>
          </div>
        </div>
        <div className="mt-4 pt-3 border-t border-[#e5e7eb]">
          <p className="text-[9px] text-[#555] leading-relaxed">
            Automate your job applications on LinkedIn and other platforms. Apply to multiple jobs with one click.
          </p>
        </div>
      </div>
    </BrowserMockup>
  );
}

function DashboardApplyMockup() {
  return (
    <BrowserMockup className="w-full max-w-[480px]">
      <div className="flex min-h-[260px]">
        <div className="w-[110px] bg-[#fafbfc] border-r border-[#e5e7eb] py-3 px-2 flex-shrink-0">
          <div className="flex items-center gap-1.5 mb-4">
            <div className="w-4 h-4 rounded bg-[#1a1a1a]" />
            <span className="text-[8px] font-bold text-[#1a1a1a]">firstresume</span>
          </div>
          {["All Matches", "Board", "Analytics", "Settings"].map((item, i) => (
            <div key={item} className={`text-[8px] py-1 px-1.5 rounded mb-0.5 ${i === 0 ? "bg-[#e8edf2] font-semibold text-[#1a1a1a]" : "text-[#64748b]"}`}>
              {item}
            </div>
          ))}
        </div>
        <div className="flex-1 p-3 overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-[10px] font-bold text-[#1a1a1a]">Ready to Apply</h4>
            <span className="text-[7px] px-1.5 py-0.5 rounded bg-[#dcfce7] text-[#16a34a] font-medium">Extension Connected</span>
          </div>
          <div className="space-y-2">
            {[
              { company: "TechCorp", role: "Frontend Dev", checked: true },
              { company: "DataFlow", role: "React Engineer", checked: true },
              { company: "CloudBase", role: "UI Developer", checked: false },
            ].map((job, i) => (
              <div key={i} className="flex items-center justify-between py-1.5 px-2 border border-[#e5e7eb] rounded text-[8px]">
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded border ${job.checked ? "bg-[#3b82f6] border-[#3b82f6]" : "border-[#d1d5db]"} flex items-center justify-center`}>
                    {job.checked && <span className="text-white text-[6px]">&#10003;</span>}
                  </div>
                  <span className="font-semibold text-[#1a1a1a]">{job.company}</span>
                  <span className="text-[#64748b]">{job.role}</span>
                </div>
                <div className="h-5 px-2 rounded bg-[#3b82f6] flex items-center justify-center">
                  <span className="text-white text-[7px] font-semibold">Apply</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </BrowserMockup>
  );
}

/* ═══════════════════════════════════════════ */

export default function LinkedinAutoApplyPage() {
  return (
    <div className="bg-[#F5F7FA] min-h-screen pt-[100px]">
      {/* ─── Hero ─── */}
      <section className="max-w-[900px] mx-auto px-6 text-center pb-8">
        <h1 className="text-[36px] md:text-[48px] font-extrabold text-[#1a1a1a] leading-[1.12] mb-6">
          Automate your job applications on LinkedIn with our new chrome
          extension.
        </h1>
        <p className="text-[#555] text-[16px] md:text-[18px] max-w-[680px] mx-auto mb-8 leading-relaxed">
          Install our chrome extension from the web store, select the jobs you
          want to apply for, and FirstResume do the rest.
        </p>
        <PillButton>
          Let&apos;s Get Started your automatic job applications! &nbsp;&rarr;
        </PillButton>
      </section>

      {/* ─── Illustration ─── */}
      <section className="relative mt-6 mb-0">
        <div className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-b from-[#d6dfe8] to-[#b8c5d3]" />
        <div className="relative max-w-[700px] mx-auto px-6 pb-6">
          <LogoConnectionIllustration />
        </div>
      </section>

      {/* ─── Info Bar ─── */}
      <section className="bg-[#eef0f4] py-5 border-y border-[#dde1e8]">
        <p className="text-center text-[14px] md:text-[15px] text-[#1a1a1a] font-medium max-w-[700px] mx-auto px-6">
          Not sure how to connect our LinkedIn plugin? Contact our team to learn
          more.
        </p>
      </section>

      {/* ─── Section: text LEFT, card RIGHT ─── */}
      <section className="max-w-[1000px] mx-auto px-6 py-20">
        <p className="text-[12px] text-[#94a3b8] font-medium mb-2 tracking-wide">
          Advanced job search preferences
        </p>
        <div className="flex flex-col md:flex-row gap-12 items-start">
          {/* Left */}
          <div className="flex-1 max-w-[460px]">
            <h2 className="text-[24px] md:text-[32px] font-extrabold text-[#1a1a1a] leading-tight mb-8">
              Elevate Your Workflow With Our LinkedIn Extension.
            </h2>
            <div className="space-y-6 mb-8">
              {[
                {
                  num: "01",
                  text: "Simplify your workflow by automating this time-consuming task effortlessly.",
                },
                {
                  num: "02",
                  text: "View detailed summaries of application attempts for quick review and follow-up.",
                },
                {
                  num: "03",
                  text: "Answer questions interactively, allowing the chrome extension to fill in job application details seamlessly.",
                },
              ].map((item) => (
                <div key={item.num} className="flex gap-4">
                  <span className="text-[13px] font-bold text-[#c8cdd5] leading-relaxed">
                    {item.num}
                  </span>
                  <p className="text-[14px] text-[#555] leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
            <PillButton variant="outline-black">Start today</PillButton>
          </div>

          {/* Right: card */}
          <div className="flex-1 max-w-[400px]">
            <div className="bg-white border border-[#e5e7eb] rounded-xl p-6 shadow-sm">
              <div className="mb-4">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1a1a1a"
                  strokeWidth="1.5"
                >
                  <line x1="8" y1="6" x2="21" y2="6" />
                  <line x1="8" y1="12" x2="21" y2="12" />
                  <line x1="8" y1="18" x2="21" y2="18" />
                  <line x1="3" y1="6" x2="3.01" y2="6" strokeWidth="2" strokeLinecap="round" />
                  <line x1="3" y1="12" x2="3.01" y2="12" strokeWidth="2" strokeLinecap="round" />
                  <line x1="3" y1="18" x2="3.01" y2="18" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <h3 className="text-[16px] font-bold text-[#1a1a1a] mb-3 leading-snug">
                Discover the power of our LinkedIn extension in optimizing your
                job application processes.
              </h3>
              <p className="text-[13px] text-[#666] leading-relaxed">
                From automated form filling to comprehensive summaries and
                interactive questionnaires, our chrome extension empowers you to
                streamline tasks and achieve more with every job application.
                Revolutionize your workflow and experience efficiency like never
                before.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Section Heading ─── */}
      <section className="max-w-[900px] mx-auto px-6 text-center pb-14">
        <h2 className="text-[28px] md:text-[36px] font-extrabold text-[#1a1a1a]">
          Getting Started With The FirstResume Extension
        </h2>
      </section>

      {/* ─── Sub-section 1: text LEFT, screenshot RIGHT ─── */}
      <section className="max-w-[1000px] mx-auto px-6 pb-20">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-4">
            <h3 className="text-[24px] font-extrabold text-[#1a1a1a]">
              Filter And Find Extension-Supported Matches
            </h3>
            <p className="text-[#555] text-[15px] leading-relaxed">
              Head to the All Matches section in your dashboard and apply the
              &apos;Matches with pending automation&apos; filter. This will help
              you easily spot jobs listed as Extension-Supported. Browse through
              the list, choose the opportunities that interest you the most, and
              click Apply to move forward.
            </p>
            <PillButton>Start today</PillButton>
          </div>
          <div className="flex-1">
            <AllMatchesMockup />
          </div>
        </div>
      </section>

      {/* ─── Sub-section 2: screenshot LEFT, text RIGHT ─── */}
      <section className="max-w-[1000px] mx-auto px-6 pb-20">
        <div className="flex flex-col md:flex-row-reverse items-center gap-12">
          <div className="flex-1 space-y-4">
            <h3 className="text-[24px] font-extrabold text-[#1a1a1a]">
              Follow The Setup Instructions
            </h3>
            <p className="text-[#555] text-[15px] leading-relaxed">
              Once you click Apply on an Extension Supported job, a pop-up or
              panel will appear with everything you need to get started. It will
              guide you through the necessary installations and let you select
              which job platforms you need to be logged into in order to use the
              extension correctly.
            </p>
            <PillButton>Start today</PillButton>
          </div>
          <div className="flex-1">
            <SetupInstructionsMockup />
          </div>
        </div>
      </section>

      {/* ─── Sub-section 3: text LEFT, screenshot RIGHT ─── */}
      <section className="max-w-[1000px] mx-auto px-6 pb-20">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-4">
            <h3 className="text-[24px] font-extrabold text-[#1a1a1a]">
              Add The Extension To Chrome
            </h3>
            <p className="text-[#555] text-[15px] leading-relaxed">
              You&apos;ll be redirected to the Chrome Web Store page. Simply
              click &apos;Add to Chrome&apos; to install the extension to your
              browser. It only takes a few seconds and sets you up for automated
              job applications directly from your dashboard.
            </p>
            <PillButton>Start today</PillButton>
          </div>
          <div className="flex-1">
            <ChromeStoreMockup />
          </div>
        </div>
      </section>

      {/* ─── Sub-section 4: screenshot LEFT, text RIGHT ─── */}
      <section className="max-w-[1000px] mx-auto px-6 pb-20">
        <div className="flex flex-col md:flex-row-reverse items-center gap-12">
          <div className="flex-1 space-y-4">
            <h3 className="text-[24px] font-extrabold text-[#1a1a1a]">
              Apply With One Click
            </h3>
            <p className="text-[#555] text-[15px] leading-relaxed">
              Go back to your FirstResume dashboard. Now that the extension is
              linked and you&apos;ve logged into the relevant platforms, select
              the jobs you want to apply for and hit Apply. The extension will
              take care and automatically submit your applications.
            </p>
            <PillButton>Start today</PillButton>
          </div>
          <div className="flex-1">
            <DashboardApplyMockup />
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
