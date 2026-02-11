import FeaturePageLayout from "@/components/sections/feature-page-layout";
import Link from "next/link";

export default function JobMatchingPage() {
  return (
    <FeaturePageLayout
      heroTitle="The most advanced Job Matching Platform to help you get a job"
      heroSubtitle="Use AI to accelerate your job search. Search and apply across all the top job platforms. With Smart job matching and AI, find your dream job."
      screenshotPlaceholder="Job card — Junior Project Manager, match score, salary range, location"
      extraContent={
        <section className="max-w-[1100px] mx-auto px-6 py-16">
          <h2 className="text-[28px] md:text-[32px] font-extrabold text-[#1a1a1a] text-center mb-10">
            Help Your Clients Accelerate Their Job Search
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {["Automatically Apply", "Email Templates", "Resume/Cover", "Job Filtering", "CV Improvements tips", "Multiple job searches in parallel"].map((tab) => (
              <span key={tab} className="bg-white border border-[#e5e5e5] rounded-full px-5 py-2 text-[13px] text-[#555] font-medium">
                {tab}
              </span>
            ))}
          </div>
        </section>
      }
      stepsHeading="Here Is How It Works"
      steps={[
        {
          title: "Create A New Automated Job Search",
          description: "Create a new loop and define your criteria. Set job titles, locations, and keywords to find the best matches.",
          imagePlaceholder: "New loop creation form",
        },
        {
          title: "Find All Your Matches And Applications In A Single Dashboard",
          description: "See all your job matches in one place. Review, filter, and manage all applications from a single dashboard.",
          imagePlaceholder: "All matches dashboard",
        },
        {
          title: "Track Progress For Each Job",
          description: "Track whether the company opened your email, clicked your CV, and monitor the full application timeline.",
          imagePlaceholder: "Job progress tracking with email open indicators",
        },
        {
          title: "Track All Important Metrics And Improve Your Job Search",
          description: "View pie chart analytics and performance metrics to continuously optimize your job search strategy.",
          imagePlaceholder: "Analytics dashboard with pie charts",
        },
        {
          title: "Organize Your Job Search With The Kanban Board",
          description: "Drag and drop jobs between columns to organize your applications into Favorites, Applied, and Interview stages.",
          imagePlaceholder: "Kanban board with drag-and-drop",
        },
      ]}
    />
  );
}
