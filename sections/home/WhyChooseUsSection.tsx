"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

const whyChooseUs = [
  {
    title: "University-Qualified Instruction",
    titleTa: "பல்கலைக்கழகத் தகுதி பெற்ற கற்பித்தல்",
    desc: "Taught directly by Lavanya, BICT (Hons) from the University of Jaffna and former Visiting Lecturer.",
    descTa: "யாழ்ப்பாணப் பல்கலைக்கழக BICT (Hons) பட்டதாரியும் முன்னாள் வருகை விரிவுரையாளருமான லாவண்யா ஆசிரியரால் நேரடியாகக் கற்பிக்கப்படுகிறது.",
    stat: "BICT",
    statLabel: "Hons Degree",
  },
  {
    title: "On-Demand Recorded Revisions",
    titleTa: "பதிவு செய்யப்பட்ட பாட மீள்பார்வைகள்",
    desc: "Live online classes are recorded in HD so enrolled students can revisit complex topics before term tests.",
    descTa: "நேரலை இணைய வகுப்புகள் HD தரத்தில் பதிவு செய்யப்படுவதால் தவணைப் பரீட்சைகளுக்கு முன் மாணவர்கள் மீண்டும் பார்க்கலாம்.",
    stat: "HD",
    statLabel: "Class Replays",
  },
  {
    title: "Instant Diagnostic Marks",
    titleTa: "உடனடிப் புள்ளி & பகுப்பாய்வு",
    desc: "Get immediate automated breakdowns for online MCQ practice tests to spot weak units early.",
    descTa: "இணைய MCQ பயிற்சிப் பரீட்சைகளில் உடனடிப் புள்ளிகளையும் விளக்கங்களையும் பெற்று பலவீனமான பாடங்களை முன்கூட்டியே சரிசெய்யலாம்.",
    stat: "Live",
    statLabel: "Test Analytics",
  },
];

const onlineLearningEasy = [
  {
    step: "01",
    title: "Join From Any Device",
    titleTa: "எந்தச் சாதனத்திலிருந்தும் இணையலாம்",
    desc: "Attend live classes smoothly on a smartphone, tablet, or laptop with one click — no complex setup required.",
    descTa: "திறன்பேசி (Smartphone), Tablet அல்லது Laptop மூலம் ஒரே கிளிக்கில் எளிதாக நேரலை வகுப்புகளில் கலந்து கொள்ளலாம்.",
  },
  {
    step: "02",
    title: "Zero Travel, Safe at Home",
    titleTa: "பயண நேரமில்லை, வீட்டிலிருந்தே கல்வி",
    desc: "Save daily travel time and evening transport stress. Learn comfortably from home anywhere in Sri Lanka.",
    descTa: "தினசரி பயண நேரத்தையும் அலைச்சலையும் சேமித்து, இலங்கையின் எங்கிருந்தும் பாதுகாப்பாக வீட்டிலிருந்தே கற்கலாம்.",
  },
  {
    step: "03",
    title: "Clear Live Screen Coding",
    titleTa: "தெளிவான நேரலைத் திரைப் பயிற்சி",
    desc: "Watch Python code, SQL queries, and logic gates built step-by-step right in front of you — clearer than the back row of a hall.",
    descTa: "Python நிரல்கள், SQL வினவல்கள் மற்றும் தர்க்க வாயில்கள் படிப்படியாக உருவாக்கப்படுவதை உங்கள் திரையில் மிகத் தெளிவாகப் பார்க்கலாம்.",
  },
  {
    step: "04",
    title: "Pause, Rewind & Replay",
    titleTa: "நிறுத்தி, திருப்பி, மீண்டும் பார்க்கலாம்",
    desc: "Missed a class or didn't catch a tricky binary step? Every lesson is recorded in HD and uploaded within 24 hours.",
    descTa: "வகுப்பு தவறினாலோ அல்லது கடினமான பகுதியைப் புரியாமல் போனாலோ, 24 மணி நேரத்திற்குள் பதிவேற்றப்படும் HD பதிவை மீண்டும் பார்க்கலாம்.",
  },
  {
    step: "05",
    title: "Instant Auto-Marked Quizzes",
    titleTa: "உடனடித் தானியங்கி MCQ வினாடி வினா",
    desc: "Practice unit MCQs online and receive your score and answer explanations the exact second you submit.",
    descTa: "அலகு ரீதியான MCQ பயிற்சிகளைச் செய்த உடனேயே உங்கள் புள்ளிகளும் சரியான விடை விளக்கங்களும் கிடைக்கும்.",
  },
  {
    step: "06",
    title: "Direct WhatsApp Doubt Help",
    titleTa: "நேரடி WhatsApp சந்தேகத் தீர்வு",
    desc: "Never stay stuck on homework. Message Lavanya Teacher directly on WhatsApp whenever you need clarification.",
    descTa: "வீட்டுப்பாடத்தில் சந்தேகம் ஏற்பட்டால் உடனடியாக லாவண்யா ஆசிரியருக்கு WhatsApp மூலம் செய்தி அனுப்பித் தெளிவு பெறலாம்.",
  },
];

export default function WhyChooseUsSection() {
  const { isTamil } = useLanguage();
  return (
    <section className="relative overflow-hidden border-b border-[#8a00c2]/10 bg-white py-24">
      {/* Abstract Background SVG Wave */}
      <svg
        className="absolute top-0 right-0 text-[#8a00c2]/5 w-[600px] h-auto -translate-y-20 translate-x-32 pointer-events-none"
        viewBox="0 0 200 200"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill="currentColor"
          d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,81.1,-46.1C90.4,-33.1,96.1,-16.5,95.5,-0.3C94.9,15.9,88.1,31.8,78.3,45.4C68.5,59,55.8,70.2,41.2,77.7C26.5,85.2,10,88.9,-5.3,86.5C-20.6,84,-34.7,75.3,-48.5,65.8C-62.3,56.3,-75.8,45.9,-83.4,32.3C-91,18.7,-92.7,1.8,-88.9,-13.7C-85.1,-29.2,-75.7,-43.3,-63.5,-52.8C-51.3,-62.3,-36.3,-67.2,-22.4,-72.6C-8.5,-78.1,4.3,-84,17.4,-82.5C30.5,-81,43.6,-72.2,44.7,-76.4Z"
          transform="translate(100 100)"
        />
      </svg>

      <div className="container-page relative z-20 space-y-20">
        {/* PART 1: WHY CHOOSE US */}
        <div className="grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#f0822b]">
              {isTamil ? "ஏன் எம்மைத் தெரிவு செய்ய வேண்டும் · Top Bright Academy" : "Why Choose Us · Top Bright Academy"}
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl">
              {isTamil
                ? "இலங்கை பாடசாலை ICT பாடத்திட்டத்தை அடிப்படையாகக் கொண்ட கற்பித்தல்."
                : "Built around the Sri Lankan school ICT syllabus."}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600">
              {isTamil
                ? "நாம் கணினி அறிவை மாத்திரமன்றி, கட்டமைக்கப்பட்ட மீள்பார்வைகள், உடனடிப் பரீட்சைப் பகுப்பாய்வு மற்றும் தனிப்பட்ட வழிகாட்டல் மூலம் ஒவ்வொரு மாணவரும் தன்னம்பிக்கையுடன் ICT பரீட்சைகளுக்குத் தயாராக உதவுகின்றோம்."
                : "We don't just teach computer literacy. We prepare students for national examination standards with structured revision modules, real-time diagnostic testing, and active tutor guidance to help every student prepare for their ICT exams with confidence."}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-lg bg-[#8a00c2]/10 px-5 py-2.5 text-sm font-semibold text-[#8a00c2] transition hover:bg-[#8a00c2]/20"
              >
                {isTamil ? "லாவண்யா ஆசிரியரின் விவரத்தைப் பார்க்க" : "Read Teacher Lavanya's profile"}
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

          <ul className="flex flex-col gap-5">
            {whyChooseUs.map((w, i) => (
              <li
                key={w.title}
                className={`group relative flex items-start gap-5 rounded-2xl border border-slate-100 bg-[#fdf8ff] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#8a00c2]/30 hover:shadow-lg hover:shadow-[#8a00c2]/5 ${
                  i % 2 !== 0 ? "lg:ml-12" : ""
                }`}
              >
                <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-white shadow-sm border border-slate-100 group-hover:border-[#f0822b]/40 transition-colors">
                  <span className="font-display text-lg font-bold text-[#f0822b]">{w.stat}</span>
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-slate-900 transition-colors group-hover:text-[#8a00c2]">
                    {isTamil ? w.titleTa : w.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {isTamil ? w.descTa : w.desc}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* PART 2: WHY ONLINE LEARNING IS EASY */}
        <div className="rounded-3xl border border-[#8a00c2]/15 bg-gradient-to-br from-[#fdf8ff] via-white to-orange-50/40 p-8 sm:p-12 shadow-sm">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#8a00c2]/20 bg-white px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-widest text-[#8a00c2]">
              <span className="h-2 w-2 rounded-full bg-[#f0822b]" />
              {isTamil ? "எளிமையான & மனஅழுத்தமற்ற கற்றல்" : "Simple & Stress-Free"}
            </span>
            <h2 className="mt-4 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900">
              {isTamil ? (
                <>
                  Top Bright Academy உடன் இணையக் கல்வி{" "}
                  <span className="text-[#f0822b]">மிகவும் எளிது</span>
                </>
              ) : (
                <>
                  Why Online Learning Is{" "}
                  <span className="text-[#f0822b]">Easy</span> With Top Bright Academy
                </>
              )}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {isTamil
                ? "இணைய ICT வகுப்புகளுக்குப் புதியவரா? திறன்பேசியில் இணைவது முதல் பதிவு செய்யப்பட்ட பாடங்களை எப்போது வேண்டுமானாலும் மீள்பார்வை செய்வது வரை மாணவர்களுக்கும் பெற்றோருக்கும் எளிதாக வடிவமைக்கப்பட்டுள்ளது."
                : "New to online ICT classes? Everything is designed to feel effortless for both students and parents — from joining on a phone to revising recorded lessons anytime."}
            </p>
          </div>

          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 list-none p-0">
            {onlineLearningEasy.map((item) => (
              <li
                key={item.step}
                className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#8a00c2]/40 hover:shadow-md"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#8a00c2]/10 font-mono text-xs font-extrabold text-[#8a00c2] group-hover:bg-[#f0822b] group-hover:text-white transition-colors">
                  {item.step}
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-slate-900">
                  {isTamil ? item.titleTa : item.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600">
                  {isTamil ? item.descTa : item.desc}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-10 pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-center sm:text-left">
            <p className="text-sm font-medium text-slate-700">
              {isTamil
                ? "இன்னும் சந்தேகமா? எவ்விதக் கட்டாயமும் இன்றி அறிமுக இணைய வகுப்பில் கலந்து பாருங்கள்."
                : "Still unsure? Try an introductory online class with zero obligation."}
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center sm:justify-end gap-3 w-full sm:w-auto">
              <Link
                href="/enroll?mode=Online"
                className="w-full sm:w-auto text-center rounded-xl bg-[#f0822b] px-5 py-2.5 text-xs sm:text-sm font-bold text-slate-950 shadow-sm transition hover:bg-[#df7420]"
              >
                {isTamil ? "இணைய வகுப்பில் இணைக →" : "Join Online Batch →"}
              </Link>
              <Link
                href="/timetable"
                className="w-full sm:w-auto text-center rounded-xl border border-[#8a00c2]/30 bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#8a00c2] transition hover:bg-[#8a00c2]/5"
              >
                {isTamil ? "இணைய நேர அட்டவணை" : "View Online Schedule"}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
