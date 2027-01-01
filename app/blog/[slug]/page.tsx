import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import settings from "@/data/settings.json";
import { BLOG_POSTS, getBlogBySlug } from "@/data/blogs";
import {
  createPageMetadata,
  createBreadcrumbSchema,
  ORG_ID,
  SITE_URL,
} from "@/lib/seo";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = getBlogBySlug(params.slug);
  if (!post) {
    return { title: "Article Not Found" };
  }
  return createPageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    keywords: post.keywords,
  });
}

export default function BlogArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getBlogBySlug(params.slug);
  if (!post) notFound();

  const articleUrl = `${SITE_URL}/blog/${post.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${articleUrl}#article`,
        headline: post.title,
        description: post.description,
        datePublished: post.publishedAt,
        dateModified: post.publishedAt,
        inLanguage: "en",
        mainEntityOfPage: articleUrl,
        author: {
          "@type": "Person",
          name: "Lavanya",
          jobTitle: "Founder & Lead ICT Educator",
          url: `${SITE_URL}/about`,
        },
        publisher: { "@id": ORG_ID },
        image: `${SITE_URL}/cover.webp`,
      },
      {
        "@type": "FAQPage",
        "@id": `${articleUrl}#faq`,
        mainEntity: post.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
      createBreadcrumbSchema([
        { name: "ICT Guides", path: "/blog" },
        { name: post.title, path: `/blog/${post.slug}` },
      ]),
    ],
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="pointer-events-none absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-[#8a00c2]/20 blur-[150px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-[#f0822b]/15 blur-[150px]" />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 relative z-10 space-y-10">
        {/* Header */}
        <header className="space-y-4 border-b border-white/10 pb-8">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
            <span className="rounded-md bg-[#8a00c2]/25 border border-[#8a00c2]/40 px-2.5 py-1 font-bold text-purple-200 uppercase">
              {post.category}
            </span>
            <span className="rounded-md bg-white/5 border border-white/10 px-2.5 py-1 text-slate-300">
              {post.grade}
            </span>
            <span className="text-slate-400">· {post.readTime}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white">
            {post.title}
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {post.description}
          </p>

          <p className="text-xs font-mono text-slate-400">
            By{" "}
            <Link href="/about" className="text-[#f0822b] hover:underline">
              Lavanya, BICT (Hons)
            </Link>{" "}
            · Top Bright Academy (topbright.lk)
          </p>
        </header>

        {/* Direct Answer Box (AEO / GEO) */}
        <section className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-6 sm:p-7 space-y-2">
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-emerald-400">
            Quick Answer &amp; Key Summary
          </span>
          <p className="text-sm sm:text-base text-slate-100 leading-relaxed font-medium">
            {post.quickAnswer}
          </p>
        </section>

        {/* Main Sections */}
        <div className="space-y-8">
          {post.sections.map((sec) => (
            <section
              key={sec.heading}
              className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 sm:p-8 space-y-4"
            >
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                {sec.heading}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {sec.body}
              </p>
              {!!sec.bullets?.length && (
                <ul className="space-y-2 pt-1">
                  {sec.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-sm text-slate-200"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f0822b]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Interactive Website Activities & Visible Pages CTAs */}
        <section className="rounded-2xl border border-[#8a00c2]/40 bg-gradient-to-br from-[#1b0329] to-slate-900 p-6 sm:p-8 space-y-5">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#f0822b]">
              Practice &amp; Explore on Top Bright Academy
            </span>
            <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
              Take the Next Step
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {post.ctaLinks.map((cta) => (
              <Link
                key={cta.href + cta.label}
                href={cta.href}
                className="group rounded-xl border border-white/10 bg-slate-950/80 p-4 transition hover:border-[#f0822b]/60 hover:-translate-y-0.5"
              >
                <p className="font-display text-sm font-bold text-white group-hover:text-[#f0822b] transition-colors">
                  {cta.label} →
                </p>
                <p className="mt-1 text-xs text-slate-400">{cta.description}</p>
              </Link>
            ))}
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-slate-300">
              Need help choosing a batch or checking class fees? Message Lavanya Teacher directly.
            </p>
            <a
              href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
                `Hi Lavanya Teacher, I read "${post.title}" on topbright.lk and would like to ask about ICT classes.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-5 py-2.5 text-xs font-bold text-emerald-300 hover:bg-emerald-500/25 transition whitespace-nowrap"
            >
              WhatsApp Admissions →
            </a>
          </div>
        </section>

        {/* Visible FAQs */}
        {!!post.faqs.length && (
          <section className="space-y-4">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {post.faqs.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-xl border border-white/10 bg-slate-900/60 p-5 space-y-2"
                >
                  <h3 className="font-display text-base font-bold text-white">
                    {faq.q}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Footer Links back to Main Site */}
        <footer className="border-t border-white/10 pt-8 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <Link href="/" className="hover:text-white transition">
            ← Top Bright Academy Home
          </Link>
          <div className="flex flex-wrap gap-4">
            <Link href="/tools" className="hover:text-[#f0822b] transition">
              ICT Tools
            </Link>
            <Link href="/notes" className="hover:text-[#f0822b] transition">
              Unit Notes
            </Link>
            <Link href="/exams" className="hover:text-[#f0822b] transition">
              MCQ Quizzes
            </Link>
            <Link href="/downloads" className="hover:text-[#f0822b] transition">
              Study Vault
            </Link>
            <Link href="/enroll" className="text-[#f0822b] font-bold hover:underline">
              Enroll 2027 →
            </Link>
          </div>
        </footer>
      </article>
    </div>
  );
}
