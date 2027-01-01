import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_POSTS } from "@/data/blogs";
import { createPageMetadata, createBreadcrumbSchema, ORG_ID } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "ICT Study Guides, Syllabus Notes & Exam Tips (Grades 6–13)",
  description:
    "50 comprehensive Sri Lankan ICT study guides, O/L & A/L syllabus breakdowns, Python/SQL/Subnetting tutorials, and exam strategies by Top Bright Academy.",
  path: "/blog",
});

export default function BlogIndexPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://topbright.lk/blog",
        name: "Top Bright Academy ICT Knowledge Hub",
        url: "https://topbright.lk/blog",
        publisher: { "@id": ORG_ID },
      },
      createBreadcrumbSchema([{ name: "ICT Guides", path: "/blog" }]),
    ],
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="pointer-events-none absolute -left-40 top-0 h-[460px] w-[460px] rounded-full bg-[#8a00c2]/20 blur-[150px]" />
      <div className="pointer-events-none absolute -right-40 top-1/3 h-[460px] w-[460px] rounded-full bg-[#f0822b]/15 blur-[150px]" />

      <section className="relative border-b border-white/10 pt-20 pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#8a00c2]/40 bg-[#8a00c2]/20 px-4 py-1.5 text-xs font-mono font-bold tracking-widest text-purple-200 uppercase">
            ICT Knowledge Hub · {BLOG_POSTS.length} Guides
          </span>
          <h1 className="mt-5 font-display text-3xl sm:text-5xl font-extrabold tracking-tight uppercase leading-tight">
            Sri Lankan ICT{" "}
            <span className="bg-gradient-to-r from-[#8a00c2] via-purple-300 to-[#f0822b] bg-clip-text text-transparent">
              Study Guides &amp; Resources
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300 text-sm sm:text-base leading-relaxed">
            In-depth guides for Grades 6–13, G.C.E. O/L, and G.C.E. A/L ICT—paired with free interactive tools, unit notes, past papers, and online quizzes at Top Bright Academy.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 relative z-10">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-900/80 p-6 transition hover:-translate-y-1 hover:border-[#8a00c2]/60"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="rounded-md bg-[#8a00c2]/20 border border-[#8a00c2]/30 px-2.5 py-1 font-mono text-[10px] font-bold text-purple-300 uppercase">
                    {post.category}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    {post.grade}
                  </span>
                </div>
                <h2 className="font-display text-lg font-bold text-white group-hover:text-[#f0822b] transition-colors">
                  {post.title}
                </h2>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed line-clamp-3">
                  {post.description}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#f0822b]">
                <span>{post.readTime}</span>
                <span>Read Guide →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
