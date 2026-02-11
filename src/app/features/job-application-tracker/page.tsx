import FeaturePageLayout from "@/components/sections/feature-page-layout";

export default function JobApplicationTrackerPage() {
  return (
    <FeaturePageLayout
      heroTitle="Finally the best job application tracker is here to help you track your applications"
      heroSubtitle="Kanban board is the best job application tracker that allows you to track all your job applications and put structure in your daily job search process."
      screenshotPlaceholder="Kanban board with columns: Favorites, Applied, Interview"
      showConvincedBanner={false}
      stepsHeading="Check How Job Application Tracker Works"
      steps={[
        {
          title: "Create An Account",
          description: "Signing up is quick and easy. Create your free account and get started in seconds.",
          imagePlaceholder: "Signup form with illustration",
        },
        {
          title: "Add Jobs To Your Board",
          description: 'Go to your All Matches section and choose the job listings you want to track. Use the "Add to Board" option.',
          imagePlaceholder: "All Matches list with Add to Board button",
        },
        {
          title: "Categorize Your Job Applications",
          description: "Organize the jobs on your Board. Mark your favorites, drag applied jobs to Applied, and move those with interviews to Interview.",
          imagePlaceholder: "Kanban board with drag-and-drop cards",
        },
      ]}
    />
  );
}
