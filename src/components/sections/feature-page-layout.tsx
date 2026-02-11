import React from "react";
import Link from "next/link";

/* ───── Types ───── */
export interface Section {
  title: string;
  description: string;
  imageSide: "left" | "right";
  imagePlaceholder?: string;
}

export interface StepSection {
  title: string;
  description: string;
  imagePlaceholder?: string;
}

export interface InfoCard {
  icon?: React.ReactNode;
  title: string;
  description: string;
}

interface FeaturePageLayoutProps {
  /* Hero */
  heroTitle: string;
  heroSubtitle: string;
  heroCta?: string;
  heroCtaText?: string;
  screenshotPlaceholder?: string;

  /* Info bar */
  infoBar?: string;

  /* Main content sections (alternating left/right) */
  sections?: Section[];

  /* Step-by-step sections */
  stepsHeading?: string;
  steps?: StepSection[];

  /* Info cards next to sections */
  infoCards?: InfoCard[];

  /* Extra content rendered between info bar and sections */
  extraContent?: React.ReactNode;

  /* Extra content rendered after sections */
  afterSections?: React.ReactNode;

  /* "Still Not Convinced" banner */
  showConvincedBanner?: boolean;
  convincedTitle?: string;
  convincedSubtitle?: string;

  /* Final CTA */
  showFinalCta?: boolean;
  finalCtaTitle?: string;
  finalCtaButton?: string;

  /* Community CTA override */
  communityCta?: { title: string; button: string };
}

/* ───── Placeholder image component ───── */
function PlaceholderImage({ label, className = "" }: { label?: string; className?: string }) {
  return (
    <div className={`bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] border border-[#e5e5e5] flex items-center justify-center overflow-hidden ${className}`}>
      <div className="w-full h-full min-h-[200px] bg-gradient-to-br from-[#e8edf2] to-[#d1d9e2] flex items-center justify-center p-6">
        <span className="text-[#8896a6] text-sm text-center">{label || "Screenshot"}</span>
      </div>
    </div>
  );
}

/* ───── Main Layout ───── */
export default function FeaturePageLayout({
  heroTitle,
  heroSubtitle,
  heroCta,
  heroCtaText,
  screenshotPlaceholder,
  infoBar,
  sections = [],
  stepsHeading,
  steps = [],
  infoCards = [],
  extraContent,
  afterSections,
  showConvincedBanner = true,
  convincedTitle,
  convincedSubtitle,
  showFinalCta = true,
  finalCtaTitle,
  finalCtaButton,
  communityCta,
}: FeaturePageLayoutProps) {
  return (
    <div className="bg-[#F5F7FA] min-h-screen pt-[100px]">
      {/* ─── Hero ─── */}
      <section className="max-w-[900px] mx-auto px-6 text-center pb-8">
        <h1 className="text-[36px] md:text-[48px] font-extrabold text-[#1a1a1a] leading-[1.12] mb-6">
          {heroTitle}
        </h1>
        <p className="text-[#555] text-[16px] md:text-[18px] max-w-[680px] mx-auto mb-8 leading-relaxed">
          {heroSubtitle}
        </p>
          <Link
            href={heroCta || "https://app.firstresume.ai"}
            className="inline-flex items-center bg-[#1a1a1a] text-white px-8 py-3.5 rounded-full font-semibold text-[15px] hover:bg-[#333] transition-colors"
          >
            {heroCtaText || "Get Started"} &nbsp;&rarr;
        </Link>
      </section>

      {/* ─── Screenshot on gradient banner ─── */}
      <section className="relative mt-6 mb-0">
        <div className="absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-b from-[#d6dfe8] to-[#b8c5d3]" />
        <div className="relative max-w-[800px] mx-auto px-6">
          <PlaceholderImage label={screenshotPlaceholder || "Product Screenshot"} className="w-full" />
        </div>
      </section>

      {/* ─── Info bar ─── */}
      {infoBar && (
        <section className="bg-white border-y border-[#e5e5e5] py-5">
          <p className="max-w-[800px] mx-auto text-center text-[#333] text-[15px] font-medium px-6">
            {infoBar}
          </p>
        </section>
      )}

      {/* ─── Extra content ─── */}
      {extraContent}

      {/* ─── Alternating sections ─── */}
      {sections.length > 0 && (
        <section className="max-w-[1100px] mx-auto px-6 py-16 space-y-20">
          {sections.map((sec, i) => {
            const imageOnLeft = sec.imageSide === "left";
            const card = infoCards[i];
            return (
              <div key={i} className={`flex flex-col md:flex-row items-center gap-12 ${imageOnLeft ? "md:flex-row" : "md:flex-row-reverse"}`}>
                <div className="flex-1">
                  <PlaceholderImage label={sec.imagePlaceholder || sec.title} className="w-full" />
                </div>
                <div className="flex-1 space-y-4">
                  <h2 className="text-[28px] md:text-[32px] font-extrabold text-[#1a1a1a] leading-tight">
                    {sec.title}
                  </h2>
                  <p className="text-[#555] text-[15px] leading-relaxed">{sec.description}</p>
                  <Link
                    href="https://app.firstresume.ai"
                    className="inline-flex items-center bg-[#1a1a1a] text-white px-6 py-3 rounded-full font-semibold text-[14px] hover:bg-[#333] transition-colors"
                  >
                    Start today
                  </Link>
                  {card && (
                    <div className="mt-6 bg-white rounded-xl p-5 shadow-sm border border-[#e5e5e5]">
                      <h4 className="font-bold text-[15px] text-[#1a1a1a] mb-1">{card.title}</h4>
                      <p className="text-[#666] text-[13px] leading-relaxed">{card.description}</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </section>
      )}

      {/* ─── Steps section ─── */}
      {steps.length > 0 && (
        <section className="max-w-[1100px] mx-auto px-6 py-16">
          {stepsHeading && (
            <h2 className="text-[28px] md:text-[36px] font-extrabold text-[#1a1a1a] text-center mb-14">
              {stepsHeading}
            </h2>
          )}
          <div className="space-y-20">
            {steps.map((step, i) => {
              const imageOnRight = i % 2 === 0;
              return (
                <div key={i} className={`flex flex-col md:flex-row items-center gap-12 ${imageOnRight ? "" : "md:flex-row-reverse"}`}>
                  <div className="flex-1 space-y-4">
                    <h3 className="text-[24px] font-extrabold text-[#1a1a1a]">{step.title}</h3>
                    <p className="text-[#555] text-[15px] leading-relaxed">{step.description}</p>
                    <Link
                      href="https://app.firstresume.ai"
                      className="inline-flex items-center bg-[#1a1a1a] text-white px-6 py-3 rounded-full font-semibold text-[14px] hover:bg-[#333] transition-colors"
                    >
                      Start today
                    </Link>
                  </div>
                  <div className="flex-1">
                    <PlaceholderImage label={step.imagePlaceholder || step.title} className="w-full" />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ─── After sections content ─── */}
      {afterSections}

      {/* ─── Still Not Convinced ─── */}
      {showConvincedBanner && (
        <section className="bg-[#1a1a1a] py-16 mt-8">
          <div className="max-w-[700px] mx-auto text-center px-6">
            <h2 className="text-[28px] md:text-[36px] font-extrabold text-white mb-4">
              {convincedTitle || "Still Not Convinced? Start With A Free Account!"}
            </h2>
            <p className="text-[#aaa] text-[15px] mb-8 leading-relaxed">
              {convincedSubtitle || "FirstResume users get on average 50% more interviews and spend 10 hours less per week. Start automating your job search today."}
            </p>
            <Link
              href="https://app.firstresume.ai"
              className="inline-flex items-center border-2 border-white text-white px-8 py-3 rounded-full font-semibold text-[15px] hover:bg-white hover:text-[#1a1a1a] transition-colors"
            >
              Start Free Trial
            </Link>
            <p className="text-[#888] text-[13px] mt-4">No credit card required</p>
          </div>
        </section>
      )}

      {/* ─── Community / Final CTA ─── */}
      {communityCta && (
        <section className="py-16 text-center px-6">
          <h2 className="text-[28px] md:text-[36px] font-extrabold text-[#1a1a1a] mb-6">
            {communityCta.title}
          </h2>
          <Link
            href="https://app.firstresume.ai"
            className="inline-flex items-center bg-[#1a1a1a] text-white px-8 py-3.5 rounded-full font-semibold text-[15px] hover:bg-[#333] transition-colors"
          >
            {communityCta.button}
          </Link>
        </section>
      )}

      {showFinalCta && (
        <section className="bg-[#F0F2F5] py-16 text-center px-6">
          <div className="w-10 h-10 rounded-full bg-[#d1d5db] flex items-center justify-center mx-auto mb-6">
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="text-white"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" /></svg>
          </div>
          <h2 className="text-[28px] md:text-[36px] font-extrabold text-[#1a1a1a] mb-6">
            {finalCtaTitle || "FirstResume Helps You Find A Job Faster"}
          </h2>
          <Link
            href="https://app.firstresume.ai"
            className="inline-flex items-center bg-[#1a1a1a] text-white px-8 py-3.5 rounded-full font-semibold text-[15px] hover:bg-[#333] transition-colors"
          >
            {finalCtaButton || "Join the FirstResume community"} &nbsp;&rarr;
          </Link>
        </section>
      )}
    </div>
  );
}
