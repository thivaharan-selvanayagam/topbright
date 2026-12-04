"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import settings from "@/data/settings.json";
import { useLanguage } from "@/components/LanguageProvider";

export default function HeroSection() {
  const [hoveredGrade, setHoveredGrade] = useState<string | null>(null);
  const { isTamil } = useLanguage();

  return (
    <section className="relative overflow-hidden border-b border-[#8a00c2]/10 bg-gradient-to-b from-[#fdf8ff] via-white to-slate-50">
      <div className="absolute -left-20 -top-20 h-96 w-96 animate-pulse rounded-full bg-[#8a00c2]/10 blur-[120px]" />
      <div className="absolute -bottom-20 right-10 h-96 w-96 animate-pulse rounded-full bg-[#f0822b]/15 blur-[120px]" style={{ animationDuration: "6s" }} />
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-15" />

      <div className="container-page relative z-20 grid gap-10 py-10 sm:py-16 md:grid-cols-[1.15fr_1fr] md:py-24 items-center">
        {/* LEFT COLUMN: HERO CONTENT */}
        <div>
          <p className="font-mono text-xs sm:text-sm font-semibold text-[#8a00c2]">
            {isTamil
              ? "ஆன்லைன் · நேரடி வகுப்புகள் · ICT · தரம் 6 – 13 (தமிழ் & English)"
              : "Online · Physical · ICT Classes · Grades 6 – 13"}
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-semibold leading-[1.12] text-slate-900">
            {isTamil ? (
              <>
                ICT பரீட்சைகளில் சிறந்து விளங்குங்கள்
                <span className="mt-1.5 block text-[#f0822b] text-2xl sm:text-4xl font-bold">
                  Top Bright Academy உடன்
                </span>
              </>
            ) : (
              <>
                Excel in Your Exams with ICT classes
                <span className="mt-1.5 block text-[#f0822b] text-2xl sm:text-4xl font-bold">
                  from Top Bright Academy
                </span>
              </>
            )}
          </h1>
          <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-slate-600">
            {isTamil
              ? "மட்டக்களப்பில் நேரடி மற்றும் இலங்கை முழுவதும் ஆன்லைன் ICT வகுப்புகள் (தரம் 6–13, தமிழ் & ஆங்கில மொழி). லாவண்யா, BICT (Hons) அவர்களின் வழிகாட்டலுடன் கடந்தகால வினாத்தாள்கள், குறிப்புகள் மற்றும் இணைய வினாடி வினாக்கள்."
              : "Online and physical ICT classes in Batticaloa for Grades 6–13 (Tamil & English medium), taught by Lavanya, BICT (Hons) — with past papers, unit notes, and auto-marked quizzes."}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/enroll"
              className="group relative overflow-hidden rounded-md bg-[#8a00c2] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#8a00c2]/20 transition hover:bg-[#7200a3] focus-ring"
            >
              <span className="relative z-10">
                {isTamil ? "2027 வகுப்பில் பதிவு செய்க →" : "Enroll for 2027 Intakes →"}
              </span>
            </Link>
            <Link 
              href="/timetable" 
              className="rounded-md border border-[#8a00c2]/30 bg-white px-5 py-3 text-sm font-medium text-slate-800 shadow-sm transition hover:border-[#8a00c2] hover:text-[#8a00c2] focus-ring"
            >
              {isTamil ? "நேர அட்டவணை" : "View class timetable"}
            </Link>
            <a 
              href={`https://wa.me/${settings.whatsapp}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="rounded-md border border-emerald-500/30 bg-emerald-50 px-5 py-3 text-sm font-medium text-emerald-800 shadow-sm transition hover:border-emerald-600 hover:bg-emerald-100 focus-ring"
            >
              WhatsApp
            </a>
          </div>

          {/* 2027 Intake Batch Quick Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500 mr-1">
              {isTamil ? "2027 வகுப்புகள்:" : "2027 Batches:"}
            </span>
            <Link
              href="/enroll?batch=2027+Junior+Intake+(Grades+6%E2%80%939)&grade=Grade+6"
              className="rounded-full border border-emerald-600/30 bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-700 transition hover:bg-emerald-600 hover:text-white"
            >
              {isTamil ? "2027 தரம் 6–9" : "2027 Junior (G6–9)"}
            </Link>
            <Link
              href="/enroll?batch=2027+O%2FL+Intake&grade=Grade+10"
              className="rounded-full border border-[#8a00c2]/30 bg-[#8a00c2]/5 px-3.5 py-1 text-xs font-bold text-[#8a00c2] transition hover:bg-[#8a00c2] hover:text-white"
            >
              {isTamil ? "2027 O/L வகுப்பு" : "2027 O/L Batch"}
            </Link>
            <Link
              href="/enroll?batch=2027+A%2FL+Intake&grade=Grade+12"
              className="rounded-full border border-[#f0822b]/40 bg-[#f0822b]/10 px-3.5 py-1 text-xs font-bold text-[#c2590c] transition hover:bg-[#f0822b] hover:text-white"
            >
              {isTamil ? "2027 A/L வகுப்பு" : "2027 A/L Batch"}
            </Link>
          </div>

          <div className="mt-10 flex items-center gap-2 font-mono text-xs text-slate-500">
            <span className="flex h-2 w-2 animate-ping rounded-full bg-[#f0822b]" />
            {isTamil ? "கற்பிக்கப்படும் தரங்கள்" : "Grades taught"}{" "}
            {hoveredGrade ? `(${isTamil ? "தரம்" : "Grade"} ${hoveredGrade})` : ""}
          </div>
          
          <div className="mt-3 flex flex-wrap items-center gap-1">
            {["6", "7", "8", "9", "10", "11", "12", "13"].map((g, i) => (
              <div key={g} className="flex items-center">
                <Link
                  href={`/enroll?grade=Grade+${g}`}
                  title={`Enroll for Grade ${g} ICT`}
                  onMouseEnter={() => setHoveredGrade(g)}
                  onMouseLeave={() => setHoveredGrade(null)}
                  className={`flex h-9 w-9 items-center justify-center rounded-md border font-mono text-sm transition-all duration-200 ${
                    hoveredGrade === g 
                      ? "scale-110 border-[#f0822b] bg-[#f0822b] text-white shadow-md shadow-[#f0822b]/30" 
                      : "border-[#8a00c2]/20 bg-white text-slate-700 hover:border-[#8a00c2] hover:text-[#8a00c2]"
                  }`}
                >
                  {g}
                </Link>
                {i < 7 && <span className="h-px w-3 bg-[#8a00c2]/20" />}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: EDUCATOR PROFILE WINDOW CARD */}
        <div className="relative">
          <div className="group overflow-hidden rounded-2xl border border-[#8a00c2]/20 bg-white shadow-2xl shadow-purple-900/10 transition-all duration-300 hover:border-[#f0822b]/50">
            
            {/* WINDOW TOP BAR */}
            <div className="flex items-center justify-between border-b border-[#8a00c2]/10 bg-[#fdf8ff] px-4 py-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#f0822b]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
                <span className="ml-3 font-mono text-xs font-semibold text-slate-500">Top Bright Academy</span>
              </div>
              <span className="rounded-full bg-[#8a00c2]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#8a00c2] uppercase tracking-wider">
                Lead Educator
              </span>
            </div>

            {/* LAVANYA PHOTO CONTAINER */}
            <div className="relative h-[380px] sm:h-[420px] w-full overflow-hidden bg-gradient-to-b from-[#8a00c2]/5 to-slate-100">
              <Image
                src="/topbright_hero.webp"
                alt="Lavanya - Lead ICT Educator at Top Bright Academy"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 45vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              
              {/* Gradient overlay for contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/10 via-slate-950/20 to-transparent" />

              {/* FLOATING OVERLAY BADGE */}
              {/* <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/20 bg-white/90 p-4 backdrop-blur-md shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-900">Lavanya</h3>
                    <p className="text-xs font-medium text-[#8a00c2]">Lead ICT Educator · Batticaloa</p>
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f0822b] text-white shadow-md shadow-[#f0822b]/30">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
              </div> */}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}