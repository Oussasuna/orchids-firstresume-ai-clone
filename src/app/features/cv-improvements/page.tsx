import FeaturePageLayout from "@/components/sections/feature-page-layout";

export default function CvImprovementsPage() {
  return (
    <FeaturePageLayout
      heroTitle="Optimize your job search with statistics and feedback"
      heroSubtitle="The most advanced job search analytics to help you optimize your job search and find a job faster"
      screenshotPlaceholder="Dashboard with pie chart — jobs not matched due to low CV score, location mismatch, unrelated job title"
      infoBar="Stop applying blindly without getting any feedback. Start optimizing your CV to win the most competitive positions"
      sections={[
        {
          title: "Until Now You Applied And Waited. Now It's The Time To Apply And Optimize.",
          description: "Using Loop statistics you can see all the important issues causing a low rating of your CV. A data-driven approach to help you optimize your CV and get a high CV rating by companies. In your dashboard you can find all the important fixes.",
          imageSide: "right",
          imagePlaceholder: "CV optimization analytics dashboard",
        },
      ]}
      afterSections={
        <section className="max-w-[1100px] mx-auto px-6 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e5e5e5]">
              <h4 className="font-bold text-[15px] text-[#1a1a1a] mb-2">Job search performance statistics</h4>
              <p className="text-[#666] text-[13px]">See detailed analytics about your job search performance and identify areas for improvement.</p>
            </div>
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e5e5e5]">
                <h4 className="font-bold text-[15px] text-[#1a1a1a] mb-2">Data-driven optimizations</h4>
                <p className="text-[#666] text-[13px]">Get actionable insights based on real data to improve your application success rate.</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e5e5e5]">
                <h4 className="font-bold text-[15px] text-[#1a1a1a] mb-2">Upgrade your CV</h4>
                <p className="text-[#666] text-[13px]">99% of companies hiring online use ATS systems. Optimize your CV to pass through them.</p>
              </div>
            </div>
          </div>
        </section>
      }
    />
  );
}
