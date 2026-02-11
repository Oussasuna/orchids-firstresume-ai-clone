import FeaturePageLayout from "@/components/sections/feature-page-layout";

export default function ExcludeCompaniesPage() {
  return (
    <FeaturePageLayout
      heroTitle="Exclude companies from your automated job search"
      heroSubtitle="Smart enough to not apply by mistake to your previous employees or companies that you don't want to."
      screenshotPlaceholder="Company exclusion settings with search/filter interface"
      infoBar="For every job search (Loop) that you create you can exclude one or more companies."
      sections={[
        {
          title: "Elevate Your Workflow With Our LinkedIn Extension.",
          description: "You exclude the companies you don't want to apply for. We never apply to those companies. You can add or remove companies any time.",
          imageSide: "right",
          imagePlaceholder: "Company exclusion list management",
        },
      ]}
      infoCards={[
        {
          title: "Decide the companies you will exclude",
          description: "Having a tool that automatically applies might sound scary, that's why we have multiple rules to ensure that we always do the right thing.",
        },
      ]}
    />
  );
}
