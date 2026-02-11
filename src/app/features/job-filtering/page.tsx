import FeaturePageLayout from "@/components/sections/feature-page-layout";

export default function JobFilteringPage() {
  return (
    <FeaturePageLayout
      heroTitle="Use advanced job filters to filter job descriptions"
      heroSubtitle="Filter job descriptions based on specific keywords that you can set. Stop getting jobs that LinkedIn thinks is a good fit for your profile. Set your own rules in a single dashboard for all the platforms"
      screenshotPlaceholder="Filter dashboard with keyword and exclusion settings"
      infoBar="For every job search (Loop) that you create you can exclude one or more companies."
      sections={[
        {
          title: "With FirstResume You Set Your Own Rules",
          description: "You exclude the companies you don't want. We never apply to those companies. You can add or remove companies any time.",
          imageSide: "right",
          imagePlaceholder: "Rules and filtering settings panel",
        },
      ]}
      infoCards={[
        {
          title: "Decide the companies you will exclude",
          description: "Take full control of your job search by setting your own rules and filters.",
        },
      ]}
      stepsHeading="Find Jobs Matching Your CV Using The Following Steps:"
      steps={[
        {
          title: "Create A New Loop",
          description: "Create a new loop and set the job title, location, and keywords to start your targeted job search.",
          imagePlaceholder: "New loop form with job title, location, keywords",
        },
        {
          title: "Set Up Filters For Precision",
          description: "Refine your job search by setting up filters, exclude specific companies, add must-have keywords, and remove unwanted terms.",
          imagePlaceholder: "Advanced filter settings panel",
        },
      ]}
    />
  );
}
