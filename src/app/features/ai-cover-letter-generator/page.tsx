import FeaturePageLayout from "@/components/sections/feature-page-layout";

export default function AiCoverLetterGeneratorPage() {
  return (
    <FeaturePageLayout
      heroTitle="AI Cover Letter Generator"
      heroSubtitle="Generate professional, tailored cover letters in seconds using AI. Stand out from other candidates with personalized cover letters for every job application."
      heroCtaText="Generate your cover letter"
      screenshotPlaceholder="AI Cover Letter Generator interface with template preview"
      infoBar="Create compelling cover letters tailored to each job application automatically."
      sections={[
        {
          title: "Create Professional Cover Letters In Seconds",
          description: "Our AI analyzes the job description and your resume to generate a perfectly tailored cover letter. Save hours of writing time and increase your chances of getting interviews.",
          imageSide: "right",
          imagePlaceholder: "Cover letter generation workflow",
        },
      ]}
      infoCards={[
        {
          title: "Personalized for every application",
          description: "Each cover letter is unique and specifically crafted for the job you're applying to, highlighting the most relevant skills and experience.",
        },
      ]}
    />
  );
}
