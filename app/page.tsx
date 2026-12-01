import type { Metadata } from "next";
import SmokeCanvas from "@/sections/home/SmokeCanvas";
import HeroSection from "@/sections/home/HeroSection";
import HighlightsSection from "@/sections/home/HighlightsSection";
import WhyChooseUsSection from "@/sections/home/WhyChooseUsSection";
import PlatformFeaturesSection from "@/sections/home/PlatformFeaturesSection";
import HowItWorksSection from "@/sections/home/HowItWorksSection";
import HallOfFameSection from "@/sections/home/HallOfFameSection";
import TestimonialsSection from "@/sections/home/TestimonialsSection";
import StudyVaultSection from "@/sections/home/StudyVaultSection";
import ForParentsSection from "@/sections/home/ForParentsSection";
import FaqSection from "@/sections/home/FaqSection";
import { faqs } from "@/data/faqs";
import { db } from "@/lib/db";
import type { DownloadItem } from "@/lib/types";
import CtaSection from "@/sections/home/CtaSection";
import WhatWeOfferSection from "@/sections/home/WhatWeOfferSection";
import AcademicRoadmapSection from "@/sections/home/AcademicRoadmapSection";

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

export default async function HomePage() {
  const allDownloads = (await db.downloads.all().catch(() => [])) as DownloadItem[];
  const validPublic = allDownloads.filter(
    (d) =>
      d.fileUrl &&
      !d.comingSoon &&
      d.category !== "Unit Exams" &&
      !/^test(\s*\d*)?$/i.test(d.title.trim())
  );

  // Pick 3 diverse featured resources: latest A/L Past Paper, latest O/L Past Paper, and Python/Notes sheet
  const alPaper = validPublic.find((d) => d.category === "Past Papers" && d.title.includes("A/L"));
  const olPaper = validPublic.find((d) => d.category === "Past Papers" && d.title.includes("O/L"));
  const sheetOrBook =
    validPublic.find((d) => d.category === "Python & Practical Sheets") ||
    validPublic.find((d) => d.category === "Unit Notes") ||
    validPublic.find((d) => d.category === "Books");

  const featuredResources = [alPaper, olPaper, sheetOrBook].filter(Boolean) as DownloadItem[];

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
      <HighlightsSection />
      <WhatWeOfferSection/>
      <WhyChooseUsSection />
      <PlatformFeaturesSection />
      <HowItWorksSection />
      <HallOfFameSection />
      <TestimonialsSection />
      <StudyVaultSection featuredItems={featuredResources} />
      <ForParentsSection />
      <AcademicRoadmapSection/>
      <FaqSection />
      <CtaSection />
    </div>
  );
}