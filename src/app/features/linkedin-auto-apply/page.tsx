import FeaturePageLayout from "@/components/sections/feature-page-layout";

export default function LinkedinAutoApplyPage() {
  return (
    <FeaturePageLayout
      heroTitle="Automate your job applications on LinkedIn with our new chrome extension."
      heroSubtitle="Install our chrome extension from the web store, select the jobs you want to apply for, and let us do the rest."
      screenshotPlaceholder="FirstResume logo connecting to LinkedIn logo with arrows illustration"
      infoBar="Not sure how to connect our LinkedIn plugin? Contact our team to learn more."
      sections={[
        {
          title: "Elevate Your Workflow With Our LinkedIn Extension.",
          description: "Simplify your workflow by automating this time-consuming task effortlessly. View detailed summaries of application attempts for quick review. Answer questions interactively allowing the chrome extension to fill in job application details seamlessly.",
          imageSide: "right",
          imagePlaceholder: "LinkedIn extension workflow overview",
        },
      ]}
      infoCards={[
        {
          title: "Discover the power of our LinkedIn extension",
          description: "Discover the power of our LinkedIn extension in optimizing your job application processes. From automated form filling to interactive question answering, our chrome extension does it all.",
        },
      ]}
      stepsHeading="Getting Started With The FirstResume Extension"
      steps={[
        {
          title: "Filter And Find Extension-Supported Matches",
          description: "Head to All Matches section in your dashboard and apply the Matches with pending automation filter.",
          imagePlaceholder: "All Matches with pending automation filter",
        },
        {
          title: "Follow The Setup Instructions",
          description: "Once you click on a match to open it in a drawer, you'll see a set up with extension panel.",
          imagePlaceholder: "Extension setup instructions panel",
        },
        {
          title: "Add The Extension To Chrome",
          description: 'You\'ll be redirected to the Chrome Web Store page. Simply click "Add to Chrome".',
          imagePlaceholder: "Chrome Web Store extension page",
        },
        {
          title: "Apply With One Click",
          description: "Go back to your dashboard. Now that the extension is linked and you've logged into the relevant platforms, select the jobs you want to apply for and hit Apply.",
          imagePlaceholder: "Dashboard with Apply button for selected jobs",
        },
      ]}
    />
  );
}
