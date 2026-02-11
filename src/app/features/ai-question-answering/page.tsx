import FeaturePageLayout from "@/components/sections/feature-page-layout";

export default function AiQuestionAnsweringPage() {
  return (
    <FeaturePageLayout
      heroTitle="Automate Question answering in job applications using AI."
      heroSubtitle="Use our AI question answering feature to automatically generate answers to company's questions based on your resume, past answers and similar questions."
      screenshotPlaceholder="Question answering dashboard — saved questions with Last Approved dates, AI-generated answers popup"
      infoBar="Not sure how to use our AI answering automation? Contact our team to learn more."
      sections={[
        {
          title: "Use Artificial Intelligence To Answer Any Question",
          description: "1) Click the button that automatically fills the input with our AI generated answer. 2) In the background it will search your previous questions and answers as well as your CV/Resume. 3) With a single click you can answer the question and submit the job application.",
          imageSide: "right",
          imagePlaceholder: "AI question answering interface",
        },
      ]}
      infoCards={[
        {
          title: "Tired of answering the same questions?",
          description: "Use our innovative technology to automatically answer questions based on your experience and previous questions. This way you will be able to submit more job applications and get your next interview super fast!",
        },
      ]}
    />
  );
}
