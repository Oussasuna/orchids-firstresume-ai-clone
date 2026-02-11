import FeaturePageLayout from "@/components/sections/feature-page-layout";

export default function DynamicEmailsPage() {
  return (
    <FeaturePageLayout
      heroTitle="Use Free Personalized Email Templates for Sending Resumes & Cover Letters to Companies for a Job Offer"
      heroSubtitle="Which are the best email templates for sending resumes and cover letters? We collect job opportunities and create fully personalised emails. No effort required."
      screenshotPlaceholder='Email editor — Subject: "Opportunities", Body with {{JOB_TITLE}}, {{JOB_LOCATION}}, {{COMPANY_NAME}}, {{USER_FIRSTNAME}}, {{USER_LASTNAME}} variables and blue Save button'
      infoBar="Use variables to create fully personalised emails with our free automated job application templates. Approaching every company with a different email."
      extraContent={
        <section className="max-w-[800px] mx-auto px-6 py-12 text-center">
          <p className="text-[#555] text-[15px] mb-4">Find below a response one of our users received recently :)</p>
          <div className="bg-white rounded-xl shadow-sm border border-[#e5e5e5] p-6 text-left">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-[#e8edf2]" />
              <div>
                <p className="font-bold text-[14px] text-[#1a1a1a]">Re: Interested to learn more!</p>
                <p className="text-[12px] text-[#888]">3:54 p.m. (1 hour ago)</p>
              </div>
            </div>
            <p className="text-[#555] text-[14px]">
              Hi, Thank you for taking the time to apply for this role. I appreciate the extra effort you have put in to reach out directly to ourselves. It has made you stand out from the large amount of applications we have received.
            </p>
          </div>
        </section>
      }
      sections={[
        {
          title: "How Email Templates Can Help You Get Closer To Your Dream Job",
          description: "Using pre-made and tested templates you start getting responses. You can send fully personalised emails using email variables like {{ this }}. In your dashboard you can track email open ratio and optimize.",
          imageSide: "right",
          imagePlaceholder: "Email templates dashboard with analytics",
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
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e5e5e5]">
                <h4 className="font-bold text-[15px] text-[#1a1a1a] mb-2">Stand out between candidates</h4>
                <p className="text-[#666] text-[13px]">Keep track of all the important KPIs in your organization.</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e5e5e5]">
                <h4 className="font-bold text-[15px] text-[#1a1a1a] mb-2">Write unique emails</h4>
                <p className="text-[#666] text-[13px]">Using FirstResume you can fully optimize your writing, testing various email templates and A/B testing them.</p>
              </div>
            </div>
          </div>
        </section>
      }
      convincedTitle="Still Not Convinced? Test Your Job Closing Rate With A Free Trial Of Our Personalised & Professional Email Templates!"
    />
  );
}
