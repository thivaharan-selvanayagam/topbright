import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import CtaSection from "@/sections/home/CtaSection";

export const metadata: Metadata = {
  title: "About Us — ICT Classes & Educator in Batticaloa",
  description:
    "Learn about Top Bright Academy and lead tutor Lavanya (BICT Hons). Offering physical ICT classes in Batticaloa and interactive online courses islandwide.",
  alternates: {
    canonical: "/about",
  },
};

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

function CheckCircleIcon() {
  return (
    <svg className="w-5 h-5 text-emerald-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  );
}

const modes = [
  { 
    title: "Online Live Classes", 
    body: "Interactive live streaming sessions accessible from anywhere, with HD lesson video archives uploaded within 24 hours.",
    tag: "Virtual Classroom" 
  },
  { 
    title: "Physical Classes in Batticaloa", 
    body: "Direct face-to-face instruction held in a modern classroom setup for students who learn best in an in-person environment.",
    tag: "In-Person Learning" 
  },
  { 
    title: "One-to-One Personalized Sessions", 
    body: "Tailored private coaching focused entirely on a single student's learning speed, programming practice, and exam weak spots.",
    tag: "Individual Focus" 
  },
  { 
    title: "Interactive Group Batches", 
    body: "Small peer cohorts designed for collective past paper solving, group logic exercises, and collaborative problem-solving.",
    tag: "Collaborative Learning" 
  },
];

const pillars = [
  {
    title: "Real Exam Blueprint Alignment",
    desc: "Every theoretical module is linked straight to past national examination questions, marking schemes, and time management strategies.",
  },
  {
    title: "Instant Portal Self-Assessment",
    desc: "Students don't wait weeks for feedback. Online MCQ exams auto-mark immediately with complete logical explanations provided.",
  },
  {
    title: "Comprehensive Resource Vault",
    desc: "Subscribers receive full digital access to model papers, downloadable tutes, revision handbooks, and recorded lecture backups.",
  },
];

const aboutFaqs = [
  {
    q: "Who teaches the ICT classes at TopBright Academy?",
    a: "All classes are led directly by Lavanya, who graduated with a Bachelor of Information and Communication Technology (Honours) from the University of Jaffna and has served as a visiting lecturer at Jaffna University College.",
  },
  {
    q: "Are the courses aligned with the Sri Lankan national curriculum?",
    a: "Yes, our teaching follows the official National Institute of Education (NIE) Sri Lanka syllabus for Grade 6–9 Junior ICT, G.C.E. O/L ICT, and G.C.E. A/L ICT in both Tamil and English mediums.",
  },
  {
    q: "Can students attend physical classes in Batticaloa as well as online?",
    a: "Yes, we conduct in-person physical classes at our Kallady, Batticaloa center, along with live interactive online classes streamed nationwide with 24/7 video recording replays.",
  },
  {
    q: "How does TopBright Academy prepare students for national exams?",
    a: "We provide unit-by-unit syllabus coverage, past paper discussions from 2015 to the latest year, model test papers, and instant auto-marked online MCQ assessments through our student portal.",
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
            About Top Bright Academy
          </span>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight uppercase leading-tight max-w-4xl">
            ICT Education Rooted In <br />
            <span className="bg-gradient-to-r from-[#8a00c2] via-purple-300 to-[#f0822b] bg-clip-text text-transparent">
              Real Exam Mastery.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300 text-sm sm:text-base leading-relaxed font-medium">
            Top Bright Academy is an established educational institute founded by Lavanya, BICT (Hons), dedicated to delivering top-tier ICT education for students from Grade 6 to Advanced Level across Sri Lanka. Through structured physical classes in Batticaloa and interactive online learning nationwide, we provide syllabus-aligned curriculum coverage, rigorous past paper analysis, and automated digital self-assessments designed to turn complex computer concepts into top exam results.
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
                    <h3 className="font-display text-lg font-bold text-slate-900">Lavanya</h3>
                    <p className="font-mono text-xs font-semibold text-[#8a00c2] mt-0.5">
                      BICT (Hons) · University of Jaffna
                    </p>
                    <p className="text-[11px] text-slate-600 font-medium mt-1">
                      Founder &amp; Lead ICT Educator at Top Bright Academy
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Educator Details Content */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#8a00c2]/20 bg-[#8a00c2]/5 px-3.5 py-1 text-xs font-mono font-bold tracking-widest text-[#8a00c2] uppercase">
                <AcademicCapIcon />
                Academic Credential &amp; Background
              </span>

              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 uppercase tracking-tight">
                Guided by University-Level <br />
                <span className="text-[#f0822b]">Academic Expertise.</span>
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-slate-600 font-medium">
                At Top Bright Academy, classes are engineered and taught directly by <strong className="text-slate-900">Lavanya</strong>, bringing tertiary academic rigour and standardized teaching techniques to secondary school ICT syllabi.
              </p>

              {/* Credential Cards Grid */}
              <div className="grid gap-4 sm:grid-cols-2 pt-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f0822b]/10 border border-[#f0822b]/30">
                      <AcademicCapIcon />
                    </div>
                    <h4 className="font-display text-sm font-bold text-slate-900">BICT (Honours) Degree</h4>
                  </div>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed">
                    Graduated with an Honours Degree in Bachelor of Information &amp; Communication Technology from the <strong>University of Jaffna</strong>.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#8a00c2]/10 border border-[#8a00c2]/30">
                      <BriefcaseIcon />
                    </div>
                    <h4 className="font-display text-sm font-bold text-slate-900">Visiting Lecturer</h4>
                  </div>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed">
                    Served as a Visiting Lecturer at <strong>Jaffna University College</strong>, delivering higher education ICT frameworks.
                  </p>
                </div>
              </div>

              {/* Experience Highlight Banner */}
              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-50/80 p-5 flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white font-mono text-xl font-extrabold shadow-md">
                  5+
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold text-slate-900">Years of Proven Teaching Experience</h4>
                  <p className="text-xs text-slate-600 font-medium mt-0.5">
                    Over 5 years of dedicated experience conducting physical classes in Batticaloa and live interactive online streams islandwide.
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
              Flexible Delivery
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-white uppercase">
              4 Tailored Ways To Learn
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base font-medium">
              Whether you prefer the energy of a physical classroom or the comfort of online studying, we offer flexible class modes to suit every student.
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
                    {m.tag}
                  </span>
                  <h3 className="font-display text-lg font-bold text-white group-hover:text-[#f0822b] transition-colors">
                    {m.title}
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-300 font-medium">
                    {m.body}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>Grades 6–13</span>
                  <span className="text-[#8a00c2] font-bold">Available</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SECTION 4: OUR TEACHING METHODOLOGY (LIGHT THEME) */}
      <section className="bg-slate-50 text-slate-900 border-b border-slate-200 py-16 lg:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#8a00c2]/20 bg-[#8a00c2]/5 px-3.5 py-1 text-xs font-mono font-bold tracking-widest text-[#8a00c2] uppercase">
                Academic Philosophy
              </span>
              
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 uppercase tracking-tight">
                Why Students Excel At <br />
                <span className="bg-gradient-to-r from-[#8a00c2] to-[#f0822b] bg-clip-text text-transparent">
                  Top Bright Academy.
                </span>
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-slate-600 font-medium">
                Secondary ICT is not merely about memorizing hardware terms or software menus. We teach algorithmic logic, system design, binary math, and programming fundamentals with structured exam techniques.
              </p>

              <ul className="space-y-4 pt-2 list-none p-0">
                {pillars.map((p) => (
                  <li key={p.title} className="flex items-start gap-3.5">
                    <CheckCircleIcon />
                    <div>
                      <h4 className="font-display text-sm font-bold text-slate-900">{p.title}</h4>
                      <p className="text-xs text-slate-600 font-medium mt-0.5 leading-relaxed">{p.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Feature Showcase Box */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-2xl relative overflow-hidden">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                  <span className="font-mono text-xs font-bold text-slate-500">STUDENT LEARNING ECOSYSTEM</span>
                  <span className="font-mono text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">ACTIVE 24/7</span>
                </div>

                <ul className="space-y-4 list-none p-0">
                  <li className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                    <span className="text-xs font-mono text-slate-800 font-semibold">1. Live Interactive Lectures</span>
                    <span className="text-[10px] font-mono text-[#f0822b] font-bold">Online &amp; Physical</span>
                  </li>
                  <li className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                    <span className="text-xs font-mono text-slate-800 font-semibold">2. HD Video Replay Archives</span>
                    <span className="text-[10px] font-mono text-[#8a00c2] font-bold">Unlimited Access</span>
                  </li>
                  <li className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                    <span className="text-xs font-mono text-slate-800 font-semibold">3. Automated Online Exams</span>
                    <span className="text-[10px] font-mono text-emerald-600 font-bold">Instant Scoring</span>
                  </li>
                </ul>

                <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-slate-500 block uppercase">Admissions Status</span>
                    <span className="text-xs font-bold text-slate-900">Open For Grades 6 – 13</span>
                  </div>
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2 rounded-xl bg-[#8a00c2] px-5 py-2.5 text-xs font-bold text-white shadow-md transition-all hover:bg-[#7200a3]"
                  >
                    <span>Inquire Batches</span>
                    <ArrowRightIcon />
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 5: CURRICULUM MATRIX & GRADE COMPARISON (TABLE) */}
      <section className="bg-slate-900 text-white border-b border-slate-800 py-16 lg:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mb-10">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#f0822b]">
              Curriculum Matrix
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-white uppercase">
              Academic Levels &amp; Course Structure
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base font-medium">
              A comprehensive overview of our ICT programs across secondary school stages in Tamil and English medium.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-slate-950/80 shadow-2xl">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/5 font-mono text-[11px] uppercase tracking-wider text-[#f0822b]">
                  <th scope="col" className="py-4 px-4 sm:px-6">Level / Grades</th>
                  <th scope="col" className="py-4 px-4 sm:px-6">Key Focus Areas</th>
                  <th scope="col" className="py-4 px-4 sm:px-6">Medium</th>
                  <th scope="col" className="py-4 px-4 sm:px-6">Delivery Modes</th>
                  <th scope="col" className="py-4 px-4 sm:px-6">Assessments</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-300">
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 sm:px-6 font-bold text-white whitespace-nowrap">
                    Junior ICT<br /><span className="font-mono text-xs text-[#8a00c2] font-semibold">Grades 6–9</span>
                  </td>
                  <td className="py-4 px-4 sm:px-6">Foundational hardware, software, Scratch coding, basic logic &amp; spreadsheets</td>
                  <td className="py-4 px-4 sm:px-6 whitespace-nowrap">Tamil &amp; English</td>
                  <td className="py-4 px-4 sm:px-6 whitespace-nowrap">Physical &amp; Online</td>
                  <td className="py-4 px-4 sm:px-6">Term end tests &amp; practical checks</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 sm:px-6 font-bold text-white whitespace-nowrap">
                    G.C.E. O/L<br /><span className="font-mono text-xs text-[#8a00c2] font-semibold">Grades 10–11</span>
                  </td>
                  <td className="py-4 px-4 sm:px-6">Number systems, boolean logic, databases, web design &amp; national past paper drills</td>
                  <td className="py-4 px-4 sm:px-6 whitespace-nowrap">Tamil &amp; English</td>
                  <td className="py-4 px-4 sm:px-6 whitespace-nowrap">Physical, Online &amp; 1-to-1</td>
                  <td className="py-4 px-4 sm:px-6">Auto-marked MCQ exams &amp; paper tutes</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 sm:px-6 font-bold text-white whitespace-nowrap">
                    G.C.E. A/L<br /><span className="font-mono text-xs text-[#8a00c2] font-semibold">Grades 12–13</span>
                  </td>
                  <td className="py-4 px-4 sm:px-6">Python programming, relational DBMS (SQL), networking, systems analysis &amp; theory</td>
                  <td className="py-4 px-4 sm:px-6 whitespace-nowrap">Tamil &amp; English</td>
                  <td className="py-4 px-4 sm:px-6 whitespace-nowrap">Physical &amp; Online Batches</td>
                  <td className="py-4 px-4 sm:px-6">Model papers &amp; national blueprint tests</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 6: FREQUENTLY ASKED QUESTIONS */}
      <section className="bg-slate-950 text-white border-b border-slate-800 py-16 lg:py-20 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#f0822b]">
              Frequently Asked Questions
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-white uppercase">
              Questions About Top Bright Academy
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base font-medium">
              Common questions from parents and students regarding our educator qualifications, curriculum, and course formats.
            </p>
          </div>

          <div className="space-y-4">
            {aboutFaqs.map((faq, idx) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-white/10 bg-slate-900/80 p-6 transition-all duration-300 hover:border-purple-500/40"
                open={idx === 0}
              >
                <summary className="flex cursor-pointer items-center justify-between font-display text-base sm:text-lg font-bold text-white group-hover:text-[#f0822b]">
                  <span>{faq.q}</span>
                  <span className="ml-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 font-mono text-sm text-[#f0822b] transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-xs sm:text-sm leading-relaxed text-slate-300 font-medium">
                  {faq.a}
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