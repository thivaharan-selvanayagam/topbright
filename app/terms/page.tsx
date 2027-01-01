import type { Metadata } from "next";
import Link from "next/link";
import settings from "@/data/settings.json";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Terms of Service",
  description:
    "Review the Terms of Service for Top Bright Academy (topbright.lk), covering class enrollment, student portal usage, study materials, and fee policies.",
  path: "/terms",
});

const terms = [
  {
    title: "1. Acceptance of Terms",
    body: "By accessing topbright.lk, enrolling in our online or physical ICT classes, or using the Top Bright Academy Student Portal, you agree to be bound by these Terms of Service. If you are a student under 18, your parent or legal guardian agrees to these terms on your behalf.",
  },
  {
    title: "2. Course Enrollment & Attendance",
    body: "Enrollment is confirmed upon registration and verification of applicable monthly or term tuition fees. Students are expected to attend live online or physical classroom sessions punctually and complete assigned unit assessments. Recorded video replays are provided to enrolled students for revision and catching up on missed classes.",
  },
  {
    title: "3. Student Portal Account Security",
    body: "Each enrolled student receives an individual Student ID and password. Account credentials are strictly for personal use by the registered student and must not be shared with third parties. Top Bright Academy reserves the right to suspend accounts showing unauthorized sharing or misuse.",
  },
  {
    title: "4. Intellectual Property & Study Materials",
    body: "All lesson video recordings, custom tutes, Python code sheets, model exam papers, online MCQ banks, and unit notes published on topbright.lk are the intellectual property of Top Bright Academy (excluding official national past papers published by the Department of Examinations, Sri Lanka). Materials may be downloaded for personal academic study only and may not be redistributed, resold, or uploaded publicly without written permission.",
  },
  {
    title: "5. Fees & Payment Policy",
    body: "Class fees are communicated clearly prior to batch enrollment and are payable via bank transfer or in-person at our Kallady, Batticaloa center. Access to premium portal features, live class links, and monthly recordings is maintained while tuition status is active.",
  },
  {
    title: "6. Code of Conduct",
    body: "Students participating in live online streams, WhatsApp study groups, or physical classrooms must maintain respectful conduct toward instructors and fellow students. Disruptive behavior, academic dishonesty during online exams, or misuse of platform features may result in removal from the batch.",
  },
  {
    title: "7. Changes & Contact Information",
    body: `Top Bright Academy may update these Terms of Service as our curriculum and digital platform evolve. For inquiries regarding these terms, contact us at ${settings.email} or ${settings.phone}.`,
  },
];

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden">
      <div className="pointer-events-none absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-[#8a00c2]/20 blur-[150px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-[#f0822b]/15 blur-[150px]" />

      <section className="relative border-b border-white/10 pt-20 pb-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#8a00c2]/40 bg-[#8a00c2]/20 px-4 py-1.5 text-xs font-mono font-bold tracking-widest text-purple-200 uppercase">
            Legal &amp; Compliance
          </span>
          <h1 className="mt-5 font-display text-3xl sm:text-5xl font-extrabold tracking-tight uppercase">
            Terms of{" "}
            <span className="bg-gradient-to-r from-[#8a00c2] via-purple-300 to-[#f0822b] bg-clip-text text-transparent">
              Service
            </span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
            These Terms of Service govern your use of Top Bright Academy&apos;s website, Study Vault resources, online MCQ exams, and physical or online ICT classes across Sri Lanka.
          </p>
          <p className="mt-3 font-mono text-xs text-slate-400">
            Last Updated: December 2026 · Top Bright Academy, Batticaloa, Sri Lanka
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 relative z-10">
        <div className="space-y-6">
          {terms.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 sm:p-8 backdrop-blur-md"
            >
              <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                {item.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {item.body}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-purple-500/30 bg-slate-900/80 p-6">
          <div>
            <p className="text-sm font-bold text-white">Need clarification on academy policies?</p>
            <p className="text-xs text-slate-400 mt-1">
              Read our Privacy Policy or get in touch with our admissions team.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/privacy"
              className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold text-slate-200 hover:bg-white/10 transition"
            >
              Privacy Policy
            </Link>
            <Link
              href="/contact"
              className="rounded-xl bg-[#8a00c2] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#7200a3] transition"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
