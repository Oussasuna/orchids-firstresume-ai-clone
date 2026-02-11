import FeaturePageLayout from "@/components/sections/feature-page-layout";

export default function AiCvCheckerPage() {
  return (
    <FeaturePageLayout
      heroTitle="Best AI CV checker to improve your resume with AI"
      heroSubtitle="Use our AI CV checker to improve your resume, make it ATS friendly and get more interviews."
      heroCtaText="Check your CV score with AI"
      screenshotPlaceholder="CV checker dashboard — score metrics with green/yellow indicators"
      infoBar="Not sure if your CV is good? Use our AI Checker to find your weaknesses"
      sections={[
        {
          title: "Use Our AI CV Checker For Free",
          description: "Upload your CV (one or multiple versions) in our automated AI checker. It will scan your CV and identify if it follows best practices and is ATS friendly. It will use AI to provide targeted recommendations for your resume to make it ATS friendly and get you interviews. Once you finalize your CV and have a high score, set this CV as your default CV and start automating.",
          imageSide: "right",
          imagePlaceholder: "AI CV checker upload and results interface",
        },
      ]}
      infoCards={[
        {
          title: "Tired of applying and getting ghosted?",
          description: "Our CV optimizer will scan your CV automatically. Before sending a job application, make sure that your CV follows the best practices. Most ATS platforms will reject your CV automatically if it doesn't meet the best practices and the majority of candidates do not know. That's why we built a tool to help you get instant feedback for your CV.",
        },
      ]}
      stepsHeading="Check How Our AI CV Checker Works:"
      steps={[
        {
          title: "Upload Your CV With One Click",
          description: "Boost your job prospects by uploading your CV into our AI CV checker for instant automated feedback.",
          imagePlaceholder: "CV upload interface with drag-and-drop",
        },
        {
          title: "Scan Your CV With AI",
          description: "Let our AI CV checker analyze your resume, ensuring it checks best practices and is fully optimized for ATS compatibility.",
          imagePlaceholder: "AI scanning progress with checklist",
        },
        {
          title: "AI Recommends, You Improve!",
          description: "Delivers targeted recommendations to optimize your resume for ATS compatibility and boost your chances of landing interviews.",
          imagePlaceholder: "Recommendations list with improvement suggestions",
        },
        {
          title: "Set Your Optimized CV As Default",
          description: "Once your CV is optimized and scores high, set it as your default and let AI streamline your job applications effortlessly.",
          imagePlaceholder: "CV with high score and Set as Default button",
        },
      ]}
    />
  );
}
