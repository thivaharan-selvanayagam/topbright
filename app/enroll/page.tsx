import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import EnrollForm from "@/components/EnrollForm";
import { T } from "@/components/LocalizedText";
import { createPageMetadata, createBreadcrumbSchema, ORG_ID } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "ICT Class Enrollment & 2027 Batch Registration",
  description:
    "Enroll in Top Bright Academy's 2027 O/L, 2027 A/L, and Junior ICT (Grades 6–9) online and physical classes in Batticaloa, Sri Lanka.",
  path: "/enroll",
});

const INTAKE_BATCHES = [
  {
    badge: "2027 Intake",
    badgeTa: "2027 புதிய தொகுதி",
    title: "2027 Junior ICT Batch",
    titleTa: "2027 கனிஷ்ட ICT தொகுதி",
    grades: "Grades 6 – 9",
    gradesTa: "தரம் 6 – 9",
    desc: "Sri Lankan NIE Junior ICT syllabus: computer systems, office tools, Scratch, flowcharts, and term test mastery.",
    descTa: "இலங்கை NIE தரம் 6–9 பாடத்திட்டம்: கணினி முறைமைகள், அலுவலக மென்பொருள், Scratch, பாய்வுக்கோட்டுப் படம் & தவணைப் பரீட்சை.",
    href: "/enroll?batch=2027+Junior+Intake+(Grades+6%E2%80%939)&grade=Grade+6",
    accent: "border-emerald-500/40 hover:border-emerald-400",
  },
  {
    badge: "2027 Intake",
    badgeTa: "2027 புதிய தொகுதி",
    title: "2027 O/L ICT Batch",
    titleTa: "2027 க.பொ.த. O/L ICT தொகுதி",
    grades: "Grades 10 – 11",
    gradesTa: "தரம் 10 – 11",
    desc: "Complete NIE G.C.E. O/L syllabus: number systems, logic gates, DBMS, Pascal, HTML web design, and past papers.",
    descTa: "இலங்கை NIE O/L முழுப் பாடத்திட்டம்: எண் முறைமைகள், தர்க்க வாயில்கள், DBMS, Pascal, HTML & கடந்தகால வினாத்தாள்கள்.",
    href: "/enroll?batch=2027+O%2FL+Intake&grade=Grade+10",
    accent: "border-[#8a00c2]/40 hover:border-[#8a00c2]",
  },
  {
    badge: "2027 Intake",
    badgeTa: "2027 புதிய தொகுதி",
    title: "2027 A/L ICT Batch",
    titleTa: "2027 க.பொ.த. A/L ICT தொகுதி",
    grades: "Grades 12 – 13",
    gradesTa: "தரம் 12 – 13",
    desc: "All 13 NIE G.C.E. A/L ICT units: Python, SQL & normalization, IPv4 networking, PHP/MySQL web dev, and IoT. A/L class times are arranged individually — WhatsApp us.",
    descTa: "இலங்கை NIE A/L 13 அலகுகளும்: Python, SQL & இயல்பாக்கம், IPv4 வலையமைப்பு, PHP/MySQL & IoT. A/L வகுப்பு நேரங்கள் தனித்தனியாக ஒழுங்கமைக்கப்படும் — WhatsApp இல் தொடர்பு கொள்ளவும்.",
    href: "/enroll?batch=2027+A%2FL+Intake&grade=Grade+12",
    accent: "border-[#f0822b]/40 hover:border-[#f0822b]",
  },
];

export default function EnrollPage() {
  const enrollJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://topbright.lk/enroll",
        name: "ICT Class Enrollment & 2027 Batch Registration",
        url: "https://topbright.lk/enroll",
        about: { "@id": ORG_ID },
      },
      ...INTAKE_BATCHES.map((b) => ({
        "@type": "Course",
        name: b.title,
        description: b.desc,
        provider: { "@id": ORG_ID },
        inLanguage: ["en", "ta"],
      })),
      createBreadcrumbSchema([{ name: "Enroll", path: "/enroll" }]),
    ],
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(enrollJsonLd) }}
      />
      <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-[#8a00c2]/20 blur-[150px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-[#f0822b]/15 blur-[150px]" />

      {/* Header */}
      <section className="relative border-b border-white/10 pt-20 pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center sm:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-4 py-1.5 text-xs font-mono font-bold tracking-widest text-emerald-300 uppercase">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
            <T en="2027 Intakes Now Open" ta="2027 புதிய பதிவுகள் ஆரம்பம்" />
          </span>
          <h1 className="mt-5 font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight uppercase leading-tight">
            <T en="Enroll In" ta="இணைந்திடுங்கள் —" />{" "}
            <span className="bg-gradient-to-r from-[#8a00c2] via-purple-300 to-[#f0822b] bg-clip-text text-transparent">
              Top Bright Academy
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300 text-sm sm:text-base leading-relaxed font-medium">
            <T
              en="Reserve your seat for our 2027 O/L, 2027 A/L, or Junior ICT (Grades 6–9) batches. Choose between interactive online live streams nationwide or physical classroom coaching at our Kallady, Batticaloa center in Tamil or English medium."
              ta="2027 சாதாரண தரம் (O/L), உயர்தரம் (A/L) அல்லது கனிஷ்ட ICT (தரம் 6–9) தொகுதிகளில் உங்கள் இடத்தை முன்பதிவு செய்யுங்கள். தமிழ் மற்றும் ஆங்கில மொழி மூலங்களில் நாடு தழுவிய நேரலை இணைய வகுப்பு அல்லது மட்டக்களப்பு கல்லடி நேரடி வகுப்பைத் தெரிவு செய்யலாம்."
            />
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 relative z-10 space-y-12">
        {/* Quick 2027 Batch Selector Cards */}
        <div>
          <h2 className="font-display text-xl font-bold text-white uppercase tracking-wider mb-5">
            <T en="Quick-Select 2027 Intake Batch" ta="2027 வகுப்புத் தொகுதியைத் தெரிவு செய்க" />
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            {INTAKE_BATCHES.map((b) => (
              <Link
                key={b.title}
                href={b.href}
                className={`group rounded-2xl border bg-slate-900/80 p-6 transition-all duration-300 hover:-translate-y-1 ${b.accent}`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="rounded-md bg-white/10 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#f0822b]">
                    <T en={b.badge} ta={b.badgeTa} />
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    <T en={b.grades} ta={b.gradesTa} />
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-white group-hover:text-[#f0822b] transition-colors">
                  <T en={b.title} ta={b.titleTa} />
                </h3>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                  <T en={b.desc} ta={b.descTa} />
                </p>
                <span className="mt-4 inline-block text-xs font-bold text-purple-300 group-hover:text-white">
                  <T en="Select This Batch →" ta="இந்தத் தொகுதியைத் தெரிவு செய் →" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Main Form + Onboarding Steps */}
        <div className="grid gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 rounded-3xl border border-purple-500/30 bg-slate-900/90 p-6 sm:p-8 shadow-2xl backdrop-blur-md">
            <div className="mb-6 pb-4 border-b border-white/10">
              <h2 className="font-display text-2xl font-bold text-white uppercase">
                <T en="Student Registration Form" ta="மாணவர் பதிவுப் படிவம்" />
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                <T
                  en="Complete the details below. Lavanya Teacher will confirm your timetable slot via WhatsApp."
                  ta="கீழே உள்ள விவரங்களை நிரப்பவும். லாவண்யா ஆசிரியர் உங்கள் வகுப்பு நேரத்தை WhatsApp மூலம் உறுதிப்படுத்துவார்."
                />
              </p>
            </div>
            <Suspense
              fallback={
                <div className="py-12 text-center font-mono text-xs text-slate-400">
                  Loading enrollment form...
                </div>
              }
            >
              <EnrollForm />
            </Suspense>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 sm:p-7">
              <h3 className="font-display text-lg font-bold text-white uppercase mb-4">
                <T en="What Happens After You Apply?" ta="விண்ணப்பித்த பிறகு என்ன நடக்கும்?" />
              </h3>
              <ol className="space-y-4 text-xs sm:text-sm text-slate-300 list-none p-0">
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#8a00c2] font-mono text-xs font-bold text-white">
                    1
                  </span>
                  <span>
                    <strong className="text-white block">
                      <T en="Batch Confirmation (Usually Same Day)" ta="வகுப்பு உறுதிப்படுத்தல் (அதே நாளில்)" />
                    </strong>
                    <T
                      en="We message you on WhatsApp with available class times and medium options."
                      ta="கிடைக்கும் வகுப்பு நேரங்கள் மற்றும் மொழி மூல விவரங்களுடன் WhatsApp இல் தொடர்பு கொள்வோம்."
                    />
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#f0822b] font-mono text-xs font-bold text-slate-950">
                    2
                  </span>
                  <span>
                    <strong className="text-white block">
                      <T en="Student Portal Credentials" ta="மாணவர் இணையத்தள உள்நுழைவு" />
                    </strong>
                    <T
                      en="Receive your personal Student ID for auto-marked MCQ exams, unit notes, and HD class replays."
                      ta="தானியங்கி MCQ பரீட்சைகள், அலகுக் குறிப்புகள் மற்றும் HD வகுப்புப் பதிவுகளுக்கான உங்கள் Student ID வழங்கப்படும்."
                    />
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 font-mono text-xs font-bold text-slate-950">
                    3
                  </span>
                  <span>
                    <strong className="text-white block">
                      <T en="Join Your First Session" ta="முதல் வகுப்பில் இணைந்திடுங்கள்" />
                    </strong>
                    <T
                      en="Attend live online or in-person at Kallady, Batticaloa with full digital study tutes."
                      ta="முழுமையான பாடக் குறிப்புகளுடன் நேரலை இணையம் அல்லது மட்டக்களப்பு கல்லடி நேரடி வகுப்பில் கலந்துகொள்ளுங்கள்."
                    />
                  </span>
                </li>
              </ol>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-mono uppercase text-slate-400">
                  <T en="Need Schedule First?" ta="முதலில் நேர அட்டவணை பார்க்கவா?" />
                </p>
                <p className="text-sm font-bold text-white mt-0.5">
                  <T en="Browse Class Times" ta="வகுப்பு நேர அட்டவணையைப் பார்" />
                </p>
              </div>
              <Link
                href="/timetable"
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/10 transition"
              >
                <T en="Timetable →" ta="அட்டவணை →" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
