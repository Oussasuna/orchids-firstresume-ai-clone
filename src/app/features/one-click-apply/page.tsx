import FeaturePageLayout from "@/components/sections/feature-page-layout";
import Link from "next/link";

export default function OneClickApplyPage() {
  return (
    <FeaturePageLayout
      heroTitle="Apply with one click to every job"
      heroSubtitle="FirstResume collects jobs that match your profile and finds the best way to apply. If you don't want to apply automatically you can still evaluate every opportunity and apply with a single click."
      screenshotPlaceholder="Job detail card — Project Controls Manager at SCS Engineers, Date Matched, Company, Location (Remote, Belgium), Score 68.72%, Timeline with email status"
      infoBar="Find more details for each job in a single dashboard. Send an email to a company with a single click."
      sections={[
        {
          title: "Screen Every Job And Apply With A Single Click",
          description: "In a single platform you can find all the important details. You can manually apply with a single click. You can rate the job matches.",
          imageSide: "right",
          imagePlaceholder: "One-click apply dashboard with job details",
        },
      ]}
      infoCards={[
        {
          title: "Send emails with one click",
          description: "Rate your job matches and organize your job search all from one dashboard.",
        },
      ]}
      afterSections={
        <section className="max-w-[1100px] mx-auto px-6 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e5e5e5]">
              <h4 className="font-bold text-[15px] text-[#1a1a1a] mb-2">Rate your job matches</h4>
              <p className="text-[#666] text-[13px]">Easily evaluate each opportunity with a rating system to keep track of your preferences.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e5e5e5]">
              <h4 className="font-bold text-[15px] text-[#1a1a1a] mb-2">Organize your job search</h4>
              <p className="text-[#666] text-[13px]">Keep everything structured with a single dashboard showing all job details and application status.</p>
            </div>
          </div>
        </section>
      }
    />
  );
}
