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

export default function DynamicEmailsPage() {
  return (
    <div className="bg-[#F5F7FA] min-h-screen pt-[100px]">
      {/* ─── Hero ─── */}
      <section className="max-w-[900px] mx-auto px-6 text-center pb-8">
        <h1 className="text-[36px] md:text-[48px] font-extrabold text-[#1a1a1a] leading-[1.12] mb-6">
          Use Free Personalized Email Templates for Sending Resumes &amp; Cover Letters to Companies for a Job Offer
        </h1>
        <p className="text-[#555] text-[16px] md:text-[18px] max-w-[720px] mx-auto mb-8 leading-relaxed">
          Which are the best email templates (formats, or examples) for sending resumes and cover letters to a company offering your dream job opportunity? FirstResume collects new job opportunities and creates fully personalised emails. No effort required.
        </p>
        <PillButton>Get Started Free &nbsp;&rarr;</PillButton>
      </section>

      {/* ─── Email Editor Mockup ─── */}
      <section className="max-w-[600px] mx-auto px-6 pb-4">
        <div className="bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] border border-[#e5e5e5] overflow-hidden">
          <div className="p-6 space-y-4">
            <div>
              <label className="text-[13px] font-semibold text-[#333] block mb-1">Email subject</label>
              <div className="border border-[#ddd] rounded-lg px-4 py-2.5 text-[14px] text-[#333]">Opportunities</div>
            </div>
            <div>
              <label className="text-[13px] font-semibold text-[#333] block mb-1">Email body</label>
              <div className="border border-[#ddd] rounded-lg px-4 py-3 text-[13px] text-[#444] leading-relaxed whitespace-pre-line min-h-[240px]">
{`Hello,
I checked your website and social profiles recently and I came across your job posting regarding the {{JOB_TITLE}} at {{JOB_LOCATION}}.

I am interested in applying my knowledge in a real project in {{COMPANY_NAME}} where I will learn a lot of great things! I would be interested to learn if you have opportunities relative to my profile.

I have attached my resume to let you learn more about me.

I would love to talk to you in detail. Let me know your availability for the coming weeks.

Thanks,
{{USER_FIRSTNAME}} {{USER_LASTNAME}}`}
              </div>
            </div>
            <button className="bg-[#2563eb] text-white px-6 py-2.5 rounded-lg font-semibold text-[14px] hover:bg-[#1d4ed8] transition-colors">
              Save
            </button>
          </div>
        </div>
      </section>

      {/* ─── Info Bar ─── */}
      <section className="bg-gradient-to-r from-[#d6dfe8] to-[#b8c5d3] py-6 mt-6">
        <p className="max-w-[800px] mx-auto text-center text-[#333] text-[15px] font-medium px-6">
          Use variables to create fully personalised emails with our free automated job application templates, approaching every company with a different email. Approaching every company with a different email.
        </p>
      </section>

      {/* ─── Social Proof ─── */}
      <section className="max-w-[800px] mx-auto px-6 py-14 text-center">
        <p className="text-[#555] text-[15px] mb-6">
          Find below a response a job applicant and user of one of our free email templates received recently :)
        </p>

        {/* Email preview mockup */}
        <div className="bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] border border-[#e5e5e5] text-left overflow-hidden">
          {/* Subject bar */}
          <div className="flex items-center justify-between px-6 py-3 border-b border-[#eee]">
            <p className="font-bold text-[16px] text-[#1a1a1a]">Re: Interested to learn more!</p>
            <div className="flex items-center gap-3 text-[#999]">
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></svg>
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
            </div>
          </div>
          {/* Sender info */}
          <div className="px-6 py-3 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#e8edf2] flex-shrink-0" />
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-[14px] text-[#1a1a1a]">Jobs got</span>
                <div className="h-4 w-28 bg-[#ef4444] rounded" />
              </div>
              <p className="text-[12px] text-[#888]">to Dominic...</p>
            </div>
            <span className="text-[12px] text-[#888]">3:54 p.m. (1 hour ago)</span>
            <div className="flex gap-2 text-[#999]">
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.176 0l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.05 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z"/></svg>
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"/></svg>
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>
            </div>
          </div>
          {/* Body */}
          <div className="px-6 pb-4">
            <p className="text-[14px] text-[#333] leading-relaxed">
              Hi Dominic,<br />
              Thank you for taking the time to apply for this role. I appreciate the extra effort you have put in to reach out directly to ourselves. It has made you stand out from the large amount of applications we have received.
            </p>
            <div className="h-4 w-48 bg-[#ef4444] rounded mt-3" />
          </div>
        </div>

        <p className="text-[#555] font-semibold text-[15px] mt-6">Our users have super powers!</p>
      </section>

      {/* ─── How Email Templates Help (text LEFT, cards RIGHT) ─── */}
      <section className="max-w-[1100px] mx-auto px-6 py-16">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left */}
          <div className="flex-1 space-y-5">
            <p className="text-[#888] text-[13px]">Looking for an Automatic Job applier to auto-fill job application forms?</p>
            <h2 className="text-[28px] md:text-[32px] font-extrabold text-[#1a1a1a] leading-tight">
              How Email Templates Can Help You Get Closer To Your Dream Job
            </h2>
            <div className="space-y-4 pt-2">
              <CheckItem>Using our pre-made and tested templates you start getting responses from companies</CheckItem>
              <CheckItem>You can send fully personalised emails using our email variables like {"{{ this }}"}</CheckItem>
              <CheckItem>In your dashboard your can track email open ratio, and optimize your emails.</CheckItem>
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
                  <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h4 className="font-bold text-[15px] text-[#1a1a1a] mb-2">Send daily emails</h4>
              <p className="text-[#666] text-[13px] leading-relaxed">
                FirstResume collects jobs and finds the email of the company automatically. Then using your own email template for a specific job search, FirstResume sends your email and your CV attached.
              </p>
            </div>
            {/* 2 stacked cards */}
            <div className="flex-1 flex flex-col gap-4">
              <div className="bg-white rounded-xl p-5 shadow-sm border border-[#e5e5e5] flex-1">
                <div className="w-10 h-10 rounded-lg bg-[#E8EDF2] flex items-center justify-center mb-3">
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="#555" strokeWidth={2}>
                    <path d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                  </svg>
                </div>
                <h4 className="font-bold text-[14px] text-[#1a1a1a] mb-1">Stand out between candidates</h4>
                <p className="text-[#666] text-[12px] leading-relaxed">
                  Keep track of all the important KPIs in your organization across departments, employees, projects, and campaigns.
                </p>
              </div>
              <div className="bg-white rounded-xl p-5 shadow-sm border border-[#e5e5e5] flex-1">
                <div className="w-10 h-10 rounded-lg bg-[#E8EDF2] flex items-center justify-center mb-3">
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="#555" strokeWidth={2}>
                    <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                </div>
                <h4 className="font-bold text-[14px] text-[#1a1a1a] mb-1">Write unique emails</h4>
                <p className="text-[#666] text-[12px] leading-relaxed">
                  Using FirstResume you can fully optimize your writing, testing various email templates and A/B testing them.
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
            Still Not Convinced? Test Your Job Closing Rate With A Free Trial Of Our Personalised &amp; Professional Email Templates!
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
