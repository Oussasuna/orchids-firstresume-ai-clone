import Navbar from "@/components/sections/navbar";
import HeroSection from "@/components/sections/hero";
import DemoVideo from "@/components/sections/demo-video";
import ValueProps from "@/components/sections/value-props";
import TrustedBy from "@/components/sections/trusted-by";
import HowItWorks from "@/components/sections/how-it-works";
import Testimonials from "@/components/sections/testimonials";
import AiAgentFeatures from "@/components/sections/ai-agent-features";
import AcademicResearchSection from "@/components/sections/academic-research";
import FeatureDeepDive from "@/components/sections/feature-deep-dive";
import FeaturesGrid from "@/components/sections/features-grid";
import BlogNewsletter from "@/components/sections/blog-newsletter";
import FAQ from "@/components/sections/faq";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <DemoVideo />
      <ValueProps />
      <TrustedBy />
      <HowItWorks />
      <Testimonials />
      <AiAgentFeatures />
      <FeatureDeepDive />
      <AcademicResearchSection />
      <FeaturesGrid />
      <BlogNewsletter />
      <FAQ />
      <Footer />
    </>
  );
}
