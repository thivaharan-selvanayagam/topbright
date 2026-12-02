import type { Metadata } from "next";
import SmokeCanvas from "@/sections/home/SmokeCanvas";
import HeroSection from "@/sections/home/HeroSection";
import AcademicRoadmapSection from "@/sections/home/AcademicRoadmapSection";
import WhyChooseUsSection from "@/sections/home/WhyChooseUsSection";
import IctToolsSection from "@/sections/home/IctToolsSection";
import TestimonialsSection from "@/sections/home/TestimonialsSection";
import FaqSection from "@/sections/home/FaqSection";
import CtaSection from "@/sections/home/CtaSection";
import { faqs } from "@/data/faqs";

export const metadata: Metadata = {
  title: {
    absolute: "Top Bright Academy | ICT Classes in Batticaloa, Grades 6–13",
  },
  description:
    "Top Bright Academy offers online and physical ICT classes in Batticaloa and across Sri Lanka for Grades 6–13 with live sessions, past papers, and auto-marked exams.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <div className="relative overflow-hidden bg-slate-50 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <SmokeCanvas />
      <HeroSection />
      <AcademicRoadmapSection />
      <WhyChooseUsSection />
      <IctToolsSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaSection />
    </div>
  );
}
