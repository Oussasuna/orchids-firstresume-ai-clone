import FeaturePageLayout from "@/components/sections/feature-page-layout";

export default function AiCvBuilderPage() {
  return (
    <FeaturePageLayout
      heroTitle="AI CV Builder that helps you get hired at the top companies"
      heroSubtitle="Professionally designed templates, AI features, and a fully automated platform optimized for job applications that beat applicant tracking systems (ATS)."
      heroCtaText="Sign up for free"
      screenshotPlaceholder="CV Builder UI — John Doe, Software Engineer with Summary, Experience, Work Experience, Education sections"
      showConvincedBanner={false}
      stepsHeading="Build Your Resume In Four Easy Steps"
      steps={[
        {
          title: "Choose Your Template",
          description: "Pick from a variety of professional and modern resume templates that suit your industry and experience level.",
          imagePlaceholder: "Template picker with multiple resume designs",
        },
        {
          title: "Review And Edit",
          description: "Double-check your information for accuracy and clarity. Make sure everything looks great and reads smoothly.",
          imagePlaceholder: "Resume editor with live preview",
        },
        {
          title: "Download And Share",
          description: "Export your resume in PDF format and start applying to jobs right away, confident that you're making a great first impression.",
          imagePlaceholder: "Download screen with PDF export option",
        },
      ]}
    />
  );
}
