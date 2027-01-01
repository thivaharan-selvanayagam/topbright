import type { Metadata } from "next";
import Link from "next/link";
import settings from "@/data/settings.json";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "Read the Privacy Policy of Top Bright Academy (topbright.lk). Learn how we protect student records, contact inquiries, portal credentials, and exam results.",
  path: "/privacy",
});

const sections = [
  {
    title: "1. Information We Collect",
    body: "When you enroll in classes, submit an inquiry, or use the Top Bright Academy Student Portal, we may collect personal information including student name, parent or guardian contact number (WhatsApp/phone), grade level, school or town, language medium, class mode preference, and academic performance records such as online MCQ exam scores and unit assessment submissions.",
  },
  {
    title: "2. How We Use Your Information",
    body: "We use collected information strictly for educational and administrative purposes: managing class registrations and timetables, granting access to the Student Portal and recorded lessons, grading and tracking student exam progress, communicating class updates or fee confirmations via WhatsApp or email, and improving our teaching materials.",
  },
  {
    title: "3. Student Portal & Authentication Cookies",
    body: "Our Student Portal uses secure, HTTP-only session cookies to keep logged-in students authenticated and to protect personal exam results and unit materials. We do not use intrusive third-party advertising trackers or sell browsing data to external marketing networks.",
  },
  {
    title: "4. Data Storage & Retention",
    body: "Student accounts, exam results, and academic records are stored securely on encrypted cloud infrastructure. Uploaded unit exam answer sheets are automatically purged after 30 days following grading and review. You may request deletion or correction of student records at any time by contacting our academy administration.",
  },
  {
    title: "5. Sharing & Third-Party Services",
    body: "Top Bright Academy never sells, rents, or trades student or parent information. Information is only shared when necessary to deliver our educational services (such as hosting infrastructure and email notifications for admissions) or when required by Sri Lankan law.",
  },
  {
    title: "6. Children's Privacy & Parental Consent",
    body: "Because our courses serve secondary school students (Grades 6–13), enrollments and fee communications are encouraged to be completed with parent or guardian awareness. Parents may request access to their child's attendance, exam scores, or account details at any time.",
  },
  {
    title: "7. Contact Us Regarding Privacy",
    body: `If you have any questions about this Privacy Policy or wish to update or remove your personal data, please contact Lavanya Teacher at ${settings.email}, call ${settings.phone}, or visit us at ${settings.address}.`,
  },
];

export default function PrivacyPage() {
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
            Privacy{" "}
            <span className="bg-gradient-to-r from-[#8a00c2] via-purple-300 to-[#f0822b] bg-clip-text text-transparent">
              Policy
            </span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
            Top Bright Academy is committed to protecting the privacy and personal data of our students, parents, and website visitors. This policy explains what information we collect on topbright.lk and how it is safeguarded.
          </p>
          <p className="mt-3 font-mono text-xs text-slate-400">
            Last Updated: December 2026 · Top Bright Academy, Batticaloa, Sri Lanka
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 relative z-10">
        <div className="space-y-6">
          {sections.map((sec) => (
            <article
              key={sec.title}
              className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 sm:p-8 backdrop-blur-md"
            >
              <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                {sec.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {sec.body}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-purple-500/30 bg-slate-900/80 p-6">
          <div>
            <p className="text-sm font-bold text-white">Have a privacy or data question?</p>
            <p className="text-xs text-slate-400 mt-1">
              Reach out to our admissions desk or view our Terms of Service.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/terms"
              className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold text-slate-200 hover:bg-white/10 transition"
            >
              Terms of Service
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
