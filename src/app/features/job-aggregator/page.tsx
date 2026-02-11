import FeaturePageLayout from "@/components/sections/feature-page-layout";

export default function JobAggregatorPage() {
  return (
    <FeaturePageLayout
      heroTitle="Aggregate Job postings from 20 job boards in one platform"
      heroSubtitle="Simplifies your job search by aggregating job postings from 20 top job boards into one powerful platform. No more switching between multiple websites — access all opportunities in one place and apply effortlessly."
      screenshotPlaceholder="Dashboard showing aggregated job listings with source filters"
      infoBar="For every job search (loop) that you create, will search in 20 Job boards, will aggregate the job results in a single dashboard."
      stepsHeading="See Where Each Job Comes From: 2 Easy Ways To Identify The Job Board!"
      steps={[
        {
          title: "Filter And View Jobs By Job Board",
          description: "In the All Matches tab, you can use the filters to see jobs from specific job boards. Simply open the filters, select your preferred job board, and instantly view all matching opportunities.",
          imagePlaceholder: "Filter panel with job board selection",
        },
        {
          title: "Check The Job Posting Details",
          description: "When you open a job match, you'll see the job board's name directly in the job details. Along with that, you can find all the important information including company name, job title, and full job description.",
          imagePlaceholder: "Job detail card with source information",
        },
      ]}
    />
  );
}
