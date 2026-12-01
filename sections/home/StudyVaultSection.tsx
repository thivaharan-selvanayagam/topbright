"use client";

import Link from "next/link";
import type { DownloadItem } from "@/lib/types";

function VaultFolderIcon() {
  return (
    <svg className="w-6 h-6 text-[#8a00c2]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0" />
    </svg>
  );
}

function PdfFileIcon() {
  return (
    <svg className="w-5 h-5 text-[#8a00c2]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg className="w-4 h-4 transition-transform group-hover:translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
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

const DEFAULT_RESOURCES: DownloadItem[] = [
  {
    id: "ORaMqxeE",
    title: "2025 G.C.E. A/L ICT Past Paper",
    description: "Official 2025 Advanced Level ICT examination paper.",
    category: "Past Papers",
    grade: "Grade 12",
    fileUrl: "/uploads/1789156871550-2025.pdf",
    fileName: "2025-AL-ICT-Past-Paper.pdf",
    fileSize: "1.3 MB",
  },
  {
    id: "8OWN1oIf",
    title: "2024 G.C.E. O/L ICT Past Paper (Tamil)",
    description: "Official 2024 Ordinary Level ICT examination paper.",
    category: "Past Papers",
    grade: "Grade 11",
    fileUrl: "/uploads/1789155084857-2024_ol_tamil.pdf",
    fileName: "2024-OL-ICT-Past-Paper.pdf",
    fileSize: "2.5 MB",
  },
  {
    id: "py-sheet-01",
    title: "Python Programming Quick Reference Sheet",
    description: "Essential Python syntax, loops, functions, and file handling.",
    category: "Python & Practical Sheets",
    grade: "Grade 12",
    fileUrl: "/uploads/study-sheets/python-programming-cheat-sheet.html",
    fileName: "TopBright-Python-Cheat-Sheet.html",
    fileSize: "Printable Sheet",
  },
];

export default function StudyVaultSection({
  featuredItems,
}: {
  featuredItems?: DownloadItem[];
}) {
  const resources =
    featuredItems && featuredItems.length > 0 ? featuredItems : DEFAULT_RESOURCES;

  return (
    <section className="relative overflow-hidden bg-slate-950 py-24 border-b border-slate-800 text-white select-none">
      {/* Background Soft Glows */}
      <div className="pointer-events-none absolute -left-20 top-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-[#8a00c2]/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-20 top-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-[#f0822b]/10 blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-purple-800 bg-purple-950 px-3.5 py-1 text-xs font-mono font-bold tracking-widest text-[#8a00c2] uppercase">
              <VaultFolderIcon />
              Study Vault
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white uppercase">
              Recent Past Papers <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-[#8a00c2] to-[#f0822b] bg-clip-text text-transparent">
                &amp; Study Sheets.
              </span>
            </h2>
          </div>

          <Link
            href="/downloads"
            className="group inline-flex items-center gap-2.5 rounded-xl bg-[#8a00c2] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#8a00c2]/30 transition-all hover:bg-[#7200a3] hover:-translate-y-0.5"
          >
            <span>View All Downloads</span>
            <ArrowRightIcon />
          </Link>
        </div>

        {/* Resources Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((res, idx) => {
            const badgeBg =
              idx % 2 === 1
                ? "bg-[#f0822b]/10 text-[#f0822b] border-[#f0822b]/20"
                : "bg-[#8a00c2]/10 text-[#d880ff] border-[#8a00c2]/20";

            return (
              <div
                key={res.id || res.title}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 p-7 shadow-2xl shadow-slate-950/20 transition-all duration-300 hover:-translate-y-2 hover:border-[#8a00c2]/50 hover:shadow-[#8a00c2]/20"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#8a00c2]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="relative z-10">
                  {/* Top Badges */}
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <span className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider ${badgeBg}`}>
                      <PdfFileIcon />
                      {res.category}
                    </span>
                    {res.fileSize && (
                      <span className="font-mono text-xs font-semibold text-slate-400">
                        {res.fileSize}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-lg font-bold text-white transition-colors leading-snug group-hover:text-[#f0822b]">
                    {res.title}
                  </h3>

                  {/* Subtitle */}
                  <p className="mt-2 font-mono text-xs text-slate-400 font-medium">
                    Grade: <span className="text-slate-200 font-semibold">{res.grade}</span>
                    {res.description ? ` · ${res.description}` : ""}
                  </p>
                </div>

                {/* Direct File Actions */}
                <div className="mt-8 pt-5 border-t border-slate-800 flex items-center justify-between gap-3 relative z-10">
                  <a
                    href={res.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-bold text-slate-300 hover:border-white/30 hover:text-white transition"
                  >
                    Preview
                  </a>

                  <a
                    href={res.fileUrl}
                    download={res.fileName || res.title}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#d880ff] group-hover:text-[#f0822b] transition-colors"
                  >
                    <span>Download File</span>
                    <DownloadIcon />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
