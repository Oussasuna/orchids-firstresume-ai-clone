import Hero from "@/components/sections/hero";
import DemoVideo from "@/components/sections/demo-video";
import BenefitsGrid from "@/components/sections/benefits-grid";
import TestimonialSection from "@/components/sections/testimonial";
import AcademicSupport from "@/components/sections/academic-support";
import FeaturesGrid from "@/components/sections/features-grid";
import AdminPanel from "@/components/sections/admin-panel";
import GetStartedSteps from "@/components/sections/get-started-steps";
import BlogPreview from "@/components/sections/blog-preview";
import CtaBanners from "@/components/sections/cta-banners";
import FAQSection from "@/components/sections/faq";
import PreFooterCTA from "@/components/sections/pre-footer-cta";

export default function AcademiaPage() {
  return (
    <main>
      <Hero />
      <DemoVideo />
      <BenefitsGrid />
      <TestimonialSection />
      <AcademicSupport />
      <FeaturesGrid />
      <AdminPanel />
      <GetStartedSteps />
      <BlogPreview />
      <FAQSection />
      <PreFooterCTA />
      <CtaBanners />
    </main>
  );
}
