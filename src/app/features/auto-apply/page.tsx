import FeaturePageLayout from "@/components/sections/feature-page-layout";

export default function AutoApplyPage() {
  return (
    <FeaturePageLayout
      heroTitle="Automate Job Applications, Automatic Job applier, auto-fill job applications. All in one platform"
      heroSubtitle="Define your job search preferences, upload your CV and let us do the hard job of finding jobs and applying on your behalf!"
      screenshotPlaceholder="Application form showing auto-fill with personal information fields"
      infoBar="We know how boring and how difficult it is to input details across different job application forms. That's why we created auto-apply."
      sections={[
        {
          title: "The First End To End Job Search Automation Platform",
          description: "Match with hundreds of jobs. Automatically apply to jobs. Find statistics and get Interviews.",
          imageSide: "right",
          imagePlaceholder: "Job search automation dashboard",
        },
      ]}
      infoCards={[
        {
          title: "Automate Job Applications like never before with a powerful platform",
          description: "Our end-to-end platform handles everything from finding jobs to submitting applications automatically.",
        },
      ]}
      stepsHeading="Check How Our Auto Apply Bot Works"
      steps={[
        {
          title: "Create A Loop & Access Automations",
          description: "Begin by creating a new loop. Follow the setup process until you reach the Settings section.",
          imagePlaceholder: "Loop creation setup screen",
        },
        {
          title: "Loop Starts Finding Jobs",
          description: "Once your loop is set up, it will begin searching for job listings that match your criteria across multiple job boards.",
          imagePlaceholder: "Job search results dashboard",
        },
        {
          title: "Enable Mass Apply For More Applications",
          description: "To increase automation, toggle on the Mass Apply feature. This allows the system to send more applications automatically.",
          imagePlaceholder: "Mass apply toggle settings",
        },
        {
          title: "Filter & View Applied Jobs",
          description: "Head to the All Matches section, apply the right filters, and see the jobs where the system has automatically applied.",
          imagePlaceholder: "Applied jobs list with filters",
        },
      ]}
      showConvincedBanner={false}
      communityCta={{
        title: "Join The Community. Find Your Job 3x Faster.",
        button: "Sign up",
      }}
    />
  );
}
