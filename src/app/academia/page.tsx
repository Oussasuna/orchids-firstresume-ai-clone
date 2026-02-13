import AcademiaHero from "@/components/sections/academia-hero";
import DemoVideo from "@/components/sections/demo-video";
import BenefitsGrid from "@/components/sections/benefits-grid";
import TestimonialSection from "@/components/sections/testimonial";
import AcademicSupport from "@/components/sections/academic-support";
import AcademiaFeaturesGrid from "@/components/sections/academia-features-grid";
import AdminPanel from "@/components/sections/admin-panel";
import GetStartedSteps from "@/components/sections/get-started-steps";
import BlogPreview from "@/components/sections/blog-preview";
import CtaBanners from "@/components/sections/cta-banners";
import FAQSection from "@/components/sections/faq";
import PreFooterCTA from "@/components/sections/pre-footer-cta";

export default function AcademiaPage() {
  return (
    <main>
      <AcademiaHero />
      <DemoVideo />
      <BenefitsGrid />
      <TestimonialSection />
      <AcademicSupport />
      <AcademiaFeaturesGrid />
      <AdminPanel />
      <GetStartedSteps />
      <BlogPreview />
      <FAQSection />
      <PreFooterCTA />
      <CtaBanners />
    </main>
  );
}
