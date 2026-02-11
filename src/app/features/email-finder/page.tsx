import FeaturePageLayout from "@/components/sections/feature-page-layout";

export default function EmailFinderPage() {
  return (
    <FeaturePageLayout
      heroTitle="Find the best email to contact a company for a specific job"
      heroSubtitle="Trying to find the email of a recruiter for a job? For every job that matches your profile we will find the best email to contact"
      screenshotPlaceholder="Email editor with template variables and real recruiter response example"
      infoBar="Use variables to create fully personalised emails. Approaching every company with a different email."
      sections={[
        {
          title: "How Email Templates Can Help You Get Closer To Your Dream Job",
          description: "Send daily emails to companies. Stand out between candidates with personalised outreach. Write unique emails that get responses.",
          imageSide: "right",
          imagePlaceholder: "Email template dashboard with analytics",
        },
      ]}
      afterSections={
        <section className="max-w-[1100px] mx-auto px-6 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e5e5e5]">
              <div className="w-10 h-10 rounded-full bg-[#E8EDF2] flex items-center justify-center mb-3">
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="#555" strokeWidth={2}><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              </div>
              <h4 className="font-bold text-[15px] text-[#1a1a1a] mb-2">Send daily emails</h4>
              <p className="text-[#666] text-[13px]">FirstResume collects jobs and finds the email of the company automatically.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e5e5e5]">
              <div className="w-10 h-10 rounded-full bg-[#E8EDF2] flex items-center justify-center mb-3">
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="#555" strokeWidth={2}><path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
              </div>
              <h4 className="font-bold text-[15px] text-[#1a1a1a] mb-2">Write unique emails</h4>
              <p className="text-[#666] text-[13px]">Using FirstResume you can fully optimize your writing, testing various email templates and A/B testing them.</p>
            </div>
          </div>
        </section>
      }
    />
  );
}
