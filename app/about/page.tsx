import type { Metadata } from "next";
import Image from "next/image";
import CtaSection from "@/sections/home/CtaSection";
import { T } from "@/components/LocalizedText";
import { createPageMetadata, createBreadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "About Us — ICT Classes & Educator in Batticaloa",
  description:
    "Learn about Top Bright Academy and lead tutor Lavanya (BICT Hons). Offering physical ICT classes in Batticaloa and interactive online courses islandwide.",
  path: "/about",
});

function AcademicCapIcon() {
  return (
    <svg className="w-5 h-5 text-[#f0822b]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
    </svg>
  );
}

function BriefcaseIcon() {
  return (
    <svg className="w-5 h-5 text-[#8a00c2]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0" />
    </svg>
  );
}

const modes = [
  {
    title: "Online Live Classes",
    titleTa: "நேரலை இணைய வகுப்புகள்",
    body: "Interactive live streaming sessions accessible from anywhere, with HD lesson video archives uploaded within 24 hours.",
    bodyTa: "எங்கிருந்தும் இணையக்கூடிய நேரலை வகுப்புகள், 24 மணி நேரத்திற்குள் பதிவேற்றப்படும் HD வீடியோ பதிவுகளுடன்.",
    tag: "Virtual Classroom",
    tagTa: "இணைய வகுப்பறை",
  },
  {
    title: "Physical Classes in Batticaloa",
    titleTa: "மட்டக்களப்பு நேரடி வகுப்புகள்",
    body: "Direct face-to-face instruction held in a modern classroom setup for students who learn best in an in-person environment.",
    bodyTa: "நேரடியாகக் கற்க விரும்பும் மாணவர்களுக்காக மட்டக்களப்பு கல்லடியில் நவீன வகுப்பறையில் நடைபெறும் வகுப்புகள்.",
    tag: "In-Person Learning",
    tagTa: "நேரடி வகுப்பு",
  },
  {
    title: "One-to-One Personalized Sessions",
    titleTa: "தனிப்பட்ட (One-to-One) வகுப்புகள்",
    body: "Tailored private coaching focused entirely on a single student's learning speed, programming practice, and exam weak spots.",
    bodyTa: "ஒரு மாணவரின் கற்றல் வேகம், நிரலாக்கப் பயிற்சி மற்றும் பரீட்சைப் பலவீனங்களில் முழுக் கவனம் செலுத்தும் தனிப்பட்ட பயிற்சி.",
    tag: "Individual Focus",
    tagTa: "தனிப்பட்ட கவனம்",
  },
  {
    title: "Interactive Group Batches",
    titleTa: "சிறு குழு வகுப்புகள்",
    body: "Small peer cohorts designed for collective past paper solving, group logic exercises, and collaborative problem-solving.",
    bodyTa: "கடந்தகால வினாத்தாள் பயிற்சிகள் மற்றும் குழுப் பயிற்சிகளுக்காக உருவாக்கப்பட்ட சிறு மாணவர் தொகுதிகள்.",
    tag: "Collaborative Learning",
    tagTa: "குழுக் கற்றல்",
  },
];

const aboutFaqs = [
  {
    q: "Who teaches the ICT classes at Top Bright Academy?",
    qTa: "Top Bright Academy இல் ICT வகுப்புகளைக் கற்பிப்பவர் யார்?",
    a: "All classes are led directly by Lavanya, who graduated with a Bachelor of Information and Communication Technology (Honours) from the University of Jaffna and has served as a visiting lecturer at Jaffna University College.",
    aTa: "அனைத்து வகுப்புகளும் யாழ்ப்பாணப் பல்கலைக்கழகத்தில் BICT (Honours) பட்டம் பெற்று, யாழ்ப்பாணப் பல்கலைக்கழகக் கல்லூரியில் வருகை விரிவுரையாளராகப் பணியாற்றிய லாவண்யா ஆசிரியரால் நேரடியாகக் கற்பிக்கப்படுகின்றன.",
  },
  {
    q: "Are the courses aligned with the Sri Lankan national curriculum?",
    qTa: "வகுப்புகள் இலங்கை தேசியப் பாடத்திட்டத்திற்கு ஏற்ப அமைந்துள்ளனவா?",
    a: "Yes, our teaching follows the official National Institute of Education (NIE) Sri Lanka syllabus for Grade 6–9 Junior ICT, G.C.E. O/L ICT, and G.C.E. A/L ICT in both Tamil and English mediums, adapting smoothly to new syllabus reforms.",
    aTa: "ஆம், தமிழ் மற்றும் ஆங்கில மொழி மூலங்களில் தரம் 6–9 கனிஷ்ட ICT, க.பொ.த. O/L மற்றும் A/L ஆகிய அனைத்தும் இலங்கை தேசியக் கல்வி நிறுவக (NIE) புதிய பாடத்திட்டத்திற்கு ஏற்பக் கற்பிக்கப்படுகின்றன.",
  },
  {
    q: "Can students attend physical classes in Batticaloa as well as online?",
    qTa: "மட்டக்களப்பில் நேரடி வகுப்பிலும் இணைய வகுப்பிலும் கலந்துகொள்ள முடியுமா?",
    a: "Yes, we conduct in-person physical classes at our Kallady, Batticaloa center, along with live interactive online classes streamed nationwide with recorded video replays.",
    aTa: "ஆம், மட்டக்களப்பு கல்லடியில் நேரடி வகுப்புகளும், நாடு முழுவதும் உள்ள மாணவர்களுக்குப் பதிவு செய்யப்பட்ட வீடியோக்களுடன் கூடிய நேரலை இணைய வகுப்புகளும் நடைபெறுகின்றன.",
  },
  {
    q: "How does Top Bright Academy prepare students for national exams?",
    qTa: "தேசியப் பரீட்சைகளுக்கு Top Bright Academy மாணவர்களை எவ்வாறு தயார்படுத்துகிறது?",
    a: "We provide unit-by-unit syllabus coverage, past paper discussions from 2015 to the latest year, model test papers, and instant auto-marked online MCQ assessments through our student portal.",
    aTa: "அலகு வாரியான முழுப் பாடத்திட்டம், 2015 முதல் அண்மைய ஆண்டு வரையான கடந்தகால வினாத்தாள் கலந்துரையாடல்கள், மாதிரி வினாத்தாள்கள் மற்றும் மாணவர் இணையத்தளத்தில் உடனடி MCQ பரீட்சைகள் வழங்கப்படுகின்றன.",
  },
];

export default function AboutPage() {
  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        "@id": "https://topbright.lk/#organization",
        name: "Top Bright Academy",
        disambiguatingDescription:
          "Top Bright Academy is an educational institution in Batticaloa, Sri Lanka providing secondary ICT tuition and online classes for Grades 6–13, founded by Lavanya (BICT Hons). Not affiliated with Topbright toys.",
        url: "https://topbright.lk",
        logo: "https://topbright.lk/icon.svg",
        sameAs: [
          "https://wa.me/94714316092",
          "https://www.facebook.com/topbrightacademy",
          "https://www.youtube.com/@topbrightacademy",
        ],
        founder: {
          "@type": "Person",
          name: "Lavanya",
          jobTitle: "Founder & Lead ICT Educator",
          alumniOf: {
            "@type": "CollegeOrUniversity",
            name: "University of Jaffna",
          },
          hasCredential: {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "degree",
            name: "Bachelor of Information & Communication Technology (Honours)",
          },
        },
      },
      {
        "@type": "Person",
        "@id": "https://topbright.lk/#educator",
        name: "Lavanya",
        jobTitle: "Founder & Lead ICT Educator",
        worksFor: {
          "@type": "EducationalOrganization",
          name: "Top Bright Academy",
        },
        alumniOf: "University of Jaffna",
        knowsAbout: [
          "Information and Communication Technology",
          "Python Programming",
          "Database Management Systems",
          "Computer Networks",
          "G.C.E. O/L and A/L Examination Preparation",
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://topbright.lk/about#faq",
        mainEntity: aboutFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
      createBreadcrumbSchema([{ name: "About", path: "/about" }]),
    ],
  };

  return (
    <div className="min-h-screen select-none">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      
      {/* SECTION 1: HERO BANNER (DARK THEME) */}
      <section className="relative bg-slate-950 text-white border-b border-slate-800 pt-20 pb-16 sm:pb-20 overflow-hidden">
        <div className="pointer-events-none absolute -left-40 top-0 h-[400px] w-[400px] rounded-full bg-[#8a00c2]/20 blur-[140px]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center sm:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#8a00c2]/40 bg-[#8a00c2]/20 px-4 py-1.5 text-xs font-mono font-bold tracking-widest text-purple-200 uppercase shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#f0822b] animate-ping" />
            <T en="About Top Bright Academy" ta="Top Bright Academy பற்றி" />
          </span>
          <h1 className="mt-5 font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight uppercase leading-tight max-w-4xl">
            <T en="ICT Education Rooted In" ta="சிறந்த பரீட்சைப் பெறுபேற்றை நோக்கிய" /> <br />
            <span className="bg-gradient-to-r from-[#8a00c2] via-purple-300 to-[#f0822b] bg-clip-text text-transparent">
              <T en="Real Exam Mastery." ta="நம்பிக்கைக்குரிய ICT கல்வி." />
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300 text-sm sm:text-base leading-relaxed font-medium">
            <T
              en="Top Bright Academy is an established educational institute founded by Lavanya, BICT (Hons), dedicated to delivering structured ICT education for students from Grade 6 to Advanced Level across Sri Lanka through physical classes in Batticaloa and interactive online learning nationwide."
              ta="யாழ்ப்பாணப் பல்கலைக்கழக BICT (Hons) பட்டதாரி லாவண்யா ஆசிரியரால் நிறுவப்பட்ட Top Bright Academy, மட்டக்களப்பு நேரடி வகுப்புகள் மற்றும் நாடு தழுவிய நேரலை இணைய வகுப்புகள் ஊடாகத் தரம் 6 முதல் உயர்தரம் வரை முறையான ICT கல்வியை வழங்குகின்றது."
            />
          </p>
        </div>
      </section>

      {/* SECTION 2: EDUCATOR SPOTLIGHT & QUALIFICATIONS (LIGHT THEME) */}
      <section className="bg-slate-50 text-slate-900 border-b border-slate-200 py-16 lg:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            
            {/* Educator Portrait Card */}
            <div className="lg:col-span-5 relative">
              <div className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-4 shadow-xl">
                <div className="relative h-[380px] sm:h-[420px] w-full overflow-hidden rounded-2xl bg-gradient-to-b from-purple-100 to-slate-100">
                  <Image
                    src="/lavanya_profile.webp"
                    alt="Lavanya - BICT (Hons), Lead ICT Educator"
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/20 bg-white/90 p-4 backdrop-blur-md shadow-lg">
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      <T en="Lavanya" ta="லாவண்யா ஆசிரியர்" />
                    </h3>
                    <p className="font-mono text-xs font-semibold text-[#8a00c2] mt-0.5">
                      <T en="BICT (Hons) · University of Jaffna" ta="BICT (Hons) · யாழ்ப்பாணப் பல்கலைக்கழகம்" />
                    </p>
                    <p className="text-[11px] text-slate-600 font-medium mt-1">
                      <T
                        en="Founder & Lead ICT Educator at Top Bright Academy"
                        ta="நிறுவனர் & முதன்மை ICT ஆசிரியர் · Top Bright Academy"
                      />
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Educator Details Content */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#8a00c2]/20 bg-[#8a00c2]/5 px-3.5 py-1 text-xs font-mono font-bold tracking-widest text-[#8a00c2] uppercase">
                <AcademicCapIcon />
                <T en="Academic Credential & Background" ta="கல்வித் தகுதி & அனுபவம்" />
              </span>

              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 uppercase tracking-tight">
                <T en="Guided by University-Level" ta="பல்கலைக்கழகத் தகுதியுடன் கூடிய" /> <br />
                <span className="text-[#f0822b]">
                  <T en="Academic Expertise." ta="சிறந்த ICT வழிகாட்டல்." />
                </span>
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-slate-600 font-medium">
                <T
                  en="At Top Bright Academy, classes are engineered and taught directly by Lavanya, bringing tertiary academic rigour and structured NIE syllabus teaching techniques to secondary school ICT."
                  ta="Top Bright Academy இல் அனைத்து வகுப்புகளும் லாவண்யா ஆசிரியரால் நேரடியாக வடிவமைக்கப்பட்டு, பல்கலைக்கழகத் தரத்திலான புரிதலுடனும் இலங்கை NIE பாடத்திட்ட முறைமையுடனும் கற்பிக்கப்படுகின்றன."
                />
              </p>

              {/* Credential Cards Grid */}
              <div className="grid gap-4 sm:grid-cols-2 pt-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f0822b]/10 border border-[#f0822b]/30">
                      <AcademicCapIcon />
                    </div>
                    <h4 className="font-display text-sm font-bold text-slate-900">
                      <T en="BICT (Honours) Degree" ta="BICT (Honours) பட்டம்" />
                    </h4>
                  </div>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed">
                    <T
                      en="Graduated with an Honours Degree in Bachelor of Information & Communication Technology from the University of Jaffna."
                      ta="யாழ்ப்பாணப் பல்கலைக்கழகத்தில் தகவல் மற்றும் தொடர்பாடல் தொழில்நுட்பத்தில் (BICT Honours) சிறப்புப் பட்டம் பெற்றவர்."
                    />
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#8a00c2]/10 border border-[#8a00c2]/30">
                      <BriefcaseIcon />
                    </div>
                    <h4 className="font-display text-sm font-bold text-slate-900">
                      <T en="Visiting Lecturer" ta="வருகை விரிவுரையாளர்" />
                    </h4>
                  </div>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed">
                    <T
                      en="Served as a Visiting Lecturer at Jaffna University College, delivering higher education ICT frameworks."
                      ta="யாழ்ப்பாணப் பல்கலைக்கழகக் கல்லூரியில் வருகை விரிவுரையாளராகப் பணியாற்றி உயர்கல்வி ICT பாடங்களைக் கற்பித்த அனுபவம்."
                    />
                  </p>
                </div>
              </div>

              {/* Experience Highlight Banner */}
              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-50/80 p-5 flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white font-mono text-xl font-extrabold shadow-md">
                  5+
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold text-slate-900">
                    <T en="Years of Proven Teaching Experience" ta="5+ ஆண்டுகால கற்பித்தல் அனுபவம்" />
                  </h4>
                  <p className="text-xs text-slate-600 font-medium mt-0.5">
                    <T
                      en="Over 5 years of dedicated experience conducting physical classes in Batticaloa and live interactive online streams islandwide."
                      ta="மட்டக்களப்பில் நேரடி வகுப்புகள் மற்றும் நாடு தழுவிய நேரலை இணைய வகுப்புகளை நடத்திவரும் 5 ஆண்டுகளுக்கும் மேற்பட்ட அனுபவம்."
                    />
                  </p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: 4 TAILORED WAYS TO LEARN (DARK THEME) */}
      <section className="bg-slate-950 text-white border-b border-slate-800 py-16 lg:py-24 relative overflow-hidden">
        <div className="pointer-events-none absolute -right-40 top-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full bg-[#f0822b]/15 blur-[140px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#f0822b]">
              <T en="Flexible Delivery" ta="நெகிழ்வான கற்றல் முறைகள்" />
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-white uppercase">
              <T en="4 Tailored Ways To Learn" ta="கற்பதற்கான 4 சிறந்த வழிகள்" />
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base font-medium">
              <T
                en="Whether you prefer the energy of a physical classroom or the comfort of online studying, we offer flexible class modes to suit every student."
                ta="நேரடி வகுப்பறையாக இருந்தாலும் அல்லது வீட்டிலிருந்தே இணைய வழியாகக் கற்பதாக இருந்தாலும் ஒவ்வொரு மாணவருக்கும் பொருத்தமான கற்றல் முறைகளை வழங்குகின்றோம்."
              />
            </p>
          </div>

          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 list-none p-0">
            {modes.map((m) => (
              <li
                key={m.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-900/90 p-6 shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#8a00c2]/60 hover:bg-slate-900"
              >
                <div>
                  <span className="font-mono text-[10px] font-bold text-[#f0822b] bg-[#f0822b]/10 px-2.5 py-1 rounded-md uppercase tracking-wider inline-block mb-4 border border-[#f0822b]/20">
                    <T en={m.tag} ta={m.tagTa} />
                  </span>
                  <h3 className="font-display text-lg font-bold text-white group-hover:text-[#f0822b] transition-colors">
                    <T en={m.title} ta={m.titleTa} />
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-300 font-medium">
                    <T en={m.body} ta={m.bodyTa} />
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
                  <span><T en="Grades 6–13" ta="தரம் 6–13" /></span>
                  <span className="text-[#8a00c2] font-bold"><T en="Available" ta="கிடைக்கும்" /></span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SECTION 4: CURRICULUM MATRIX & GRADE COMPARISON (LIGHT THEME) */}
      <section className="bg-white text-slate-900 border-b border-slate-200 py-16 lg:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mb-10">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#f0822b]">
              <T en="Curriculum Matrix" ta="பாடத்திட்ட அட்டவணை" />
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-slate-900 uppercase">
              <T en="Academic Levels & Course Structure" ta="கல்வி நிலைகள் & பாடத்திட்டக் கட்டமைப்பு" />
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base font-medium">
              <T
                en="A comprehensive overview of our Sri Lankan NIE ICT programs across secondary school stages in Tamil and English medium."
                ta="தமிழ் மற்றும் ஆங்கில மொழி மூலங்களில் இலங்கை NIE பாடத்திட்டத்திற்கு ஏற்ப எமது ICT வகுப்புகளின் முழுமையான விவரம்."
              />
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-slate-50 shadow-sm">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-100 font-mono text-[11px] uppercase tracking-wider text-[#8a00c2]">
                  <th scope="col" className="py-4 px-4 sm:px-6"><T en="Level / Grades" ta="நிலை / தரம்" /></th>
                  <th scope="col" className="py-4 px-4 sm:px-6"><T en="Key Focus Areas" ta="முக்கிய பாட அலகுகள்" /></th>
                  <th scope="col" className="py-4 px-4 sm:px-6"><T en="Medium" ta="மொழி மூலம்" /></th>
                  <th scope="col" className="py-4 px-4 sm:px-6"><T en="Delivery Modes" ta="வகுப்பு முறை" /></th>
                  <th scope="col" className="py-4 px-4 sm:px-6"><T en="Assessments" ta="மதிப்பீடுகள்" /></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white text-slate-600">
                <tr className="hover:bg-purple-50/40 transition-colors">
                  <td className="py-4 px-4 sm:px-6 font-bold text-slate-900 whitespace-nowrap">
                    <T en="Junior ICT" ta="கனிஷ்ட ICT" /><br />
                    <span className="font-mono text-xs text-[#8a00c2] font-semibold">
                      <T en="Grades 6–9" ta="தரம் 6–9" />
                    </span>
                  </td>
                  <td className="py-4 px-4 sm:px-6">
                    <T
                      en="Computer systems, OS, office tools, Scratch coding, flowcharts & cyber safety"
                      ta="கணினி முறைமைகள், OS, அலுவலக மென்பொருட்கள், Scratch, பாய்வுக்கோட்டுப் படம் & இணையப் பாதுகாப்பு"
                    />
                  </td>
                  <td className="py-4 px-4 sm:px-6 whitespace-nowrap"><T en="Tamil & English" ta="தமிழ் & ஆங்கிலம்" /></td>
                  <td className="py-4 px-4 sm:px-6 whitespace-nowrap"><T en="Physical & Online" ta="நேரடி & இணையம்" /></td>
                  <td className="py-4 px-4 sm:px-6"><T en="Term tests & practical checks" ta="தவணைப் பரீட்சை & செய்முறை" /></td>
                </tr>
                <tr className="hover:bg-purple-50/40 transition-colors">
                  <td className="py-4 px-4 sm:px-6 font-bold text-slate-900 whitespace-nowrap">
                    <T en="G.C.E. O/L" ta="க.பொ.த. O/L" /><br />
                    <span className="font-mono text-xs text-[#8a00c2] font-semibold">
                      <T en="Grades 10–11" ta="தரம் 10–11" />
                    </span>
                  </td>
                  <td className="py-4 px-4 sm:px-6">
                    <T
                      en="Number systems, logic gates, DBMS, Pascal programming, HTML web design & past papers"
                      ta="எண் முறைமைகள், தர்க்க வாயில்கள், DBMS, Pascal நிரலாக்கம், HTML இணைய வடிவமைப்பு & கடந்தகால வினாத்தாள்கள்"
                    />
                  </td>
                  <td className="py-4 px-4 sm:px-6 whitespace-nowrap"><T en="Tamil & English" ta="தமிழ் & ஆங்கிலம்" /></td>
                  <td className="py-4 px-4 sm:px-6 whitespace-nowrap"><T en="Physical, Online & 1-to-1" ta="நேரடி, இணையம் & தனிப்பட்ட" /></td>
                  <td className="py-4 px-4 sm:px-6"><T en="Auto-marked MCQ exams & paper tutes" ta="தானியங்கி MCQ & வினாத்தாள் பயிற்சி" /></td>
                </tr>
                <tr className="hover:bg-purple-50/40 transition-colors">
                  <td className="py-4 px-4 sm:px-6 font-bold text-slate-900 whitespace-nowrap">
                    <T en="G.C.E. A/L" ta="க.பொ.த. A/L" /><br />
                    <span className="font-mono text-xs text-[#8a00c2] font-semibold">
                      <T en="Grades 12–13" ta="தரம் 12–13" />
                    </span>
                  </td>
                  <td className="py-4 px-4 sm:px-6">
                    <T
                      en="Computer architecture, Python, SQL & normalization, IPv4 networking, PHP/MySQL & IoT"
                      ta="கணினி கட்டமைப்பு, Python, SQL & இயல்பாக்கம், IPv4 வலையமைப்பு, PHP/MySQL & IoT"
                    />
                  </td>
                  <td className="py-4 px-4 sm:px-6 whitespace-nowrap"><T en="Tamil & English" ta="தமிழ் & ஆங்கிலம்" /></td>
                  <td className="py-4 px-4 sm:px-6 whitespace-nowrap"><T en="Physical & Online Batches" ta="நேரடி & இணைய தொகுதிகள்" /></td>
                  <td className="py-4 px-4 sm:px-6"><T en="Model papers & past paper drills" ta="மாதிரி வினாத்தாள் & கடந்தகால பயிற்சி" /></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 5: FREQUENTLY ASKED QUESTIONS (LIGHT THEME) */}
      <section className="bg-slate-50 text-slate-900 border-b border-slate-200 py-16 lg:py-20 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#f0822b]">
              <T en="Frequently Asked Questions" ta="அடிக்கடி கேட்கப்படும் கேள்விகள்" />
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-slate-900 uppercase">
              <T en="Questions About Top Bright Academy" ta="Top Bright Academy குறித்த கேள்விகள்" />
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base font-medium">
              <T
                en="Common questions from parents and students regarding our educator qualifications, curriculum, and course formats."
                ta="ஆசிரியர் தகுதி, பாடத்திட்டம் மற்றும் வகுப்பு முறைகள் குறித்துப் பெற்றோரும் மாணவர்களும் கேட்கும் பொதுவான கேள்விகள்."
              />
            </p>
          </div>

          <div className="space-y-4">
            {aboutFaqs.map((faq, idx) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-[#8a00c2]/40"
                open={idx === 0}
              >
                <summary className="flex cursor-pointer items-center justify-between font-display text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#8a00c2]">
                  <span><T en={faq.q} ta={faq.qTa} /></span>
                  <span className="ml-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#8a00c2]/10 font-mono text-sm text-[#8a00c2] transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-xs sm:text-sm leading-relaxed text-slate-600 font-medium">
                  <T en={faq.a} ta={faq.aTa} />
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />

    </div>
  );
}