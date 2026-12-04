"use client";

import { useMemo, useState, useRef, useEffect, useCallback } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import settings from "@/data/settings.json";
import type { DownloadItem } from "@/lib/types";
import { useLanguage } from "@/components/LanguageProvider";

const CATEGORY_TA: Record<string, string> = {
  "Past Papers": "கடந்தகால வினாத்தாள்கள்",
  "Python & Practical Sheets": "செய்முறை & பயிற்சித் தாள்கள்",
  "Unit Notes": "அலகுக் குறிப்புகள்",
  Books: "பாடநூல்கள்",
  "Model Papers": "மாதிரி வினாத்தாள்கள்",
  "School Exam Papers": "பாடசாலைத் தவணை வினாத்தாள்கள்",
};

const TERM_TA: Record<string, string> = {
  "Term 1": "தவணை 1",
  "Term 2": "தவணை 2",
  "Term 3": "தவணை 3",
};

const STANDARD_CATEGORIES = [
  "Past Papers",
  "Python & Practical Sheets",
  "Unit Notes",
  "Books",
  "Model Papers",
  "School Exam Papers",
] as const;

const SCHOOL_TERMS = ["Term 1", "Term 2", "Term 3"] as const;
const ITEMS_PER_PAGE = 12;

function FolderIcon({ active }: { active: boolean }) {
  return (
    <svg
      className={`w-5 h-5 transition-colors ${active ? "text-[#f0822b]" : "text-[#8a00c2]"}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-19.5 0A2.25 2.25 0 004.5 15h15a2.25 2.25 0 002.25-2.25m-19.5 0v.243a2.25 2.25 0 001.07 1.916l7.5 4.615a2.25 2.25 0 002.36 0l7.5-4.615a2.25 2.25 0 001.07-1.916V12.75"
      />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
    </svg>
  );
}

function ViewIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1010.5 18a7.5 7.5 0 006.15-3.35z" />
    </svg>
  );
}

function EmptyVaultIcon() {
  return (
    <svg className="w-12 h-12 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m6 4.125l2.25 2.25m0 0l2.25 2.25M12 13.875l2.25-2.25M12 13.875l-2.25 2.25M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
    </svg>
  );
}

export default function DownloadsList({ items = [] }: { items: DownloadItem[] }) {
  const { isTamil } = useLanguage();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const initialCategory = searchParams.get("category") || "";
  const initialGrade = searchParams.get("grade") || "All";
  const initialTerm = searchParams.get("term") || "All";
  const initialQuery = searchParams.get("q") || "";

  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [activeSubCategory, setActiveSubCategory] = useState<string>(initialTerm);
  const [activeGrade, setActiveGrade] = useState<string>(initialGrade);
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);

  const containerRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  const updateUrlParams = useCallback(
    (next: { category?: string; grade?: string; term?: string; q?: string }) => {
      const params = new URLSearchParams();
      if (next.category && next.category !== "All") params.set("category", next.category);
      if (next.grade && next.grade !== "All") params.set("grade", next.grade);
      if (next.term && next.term !== "All") params.set("term", next.term);
      if (next.q && next.q.trim()) params.set("q", next.q.trim());

      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router]
  );

  // Sync if URL query params change externally (e.g., clicking deep links)
  useEffect(() => {
    const cat = searchParams.get("category") || "";
    const grd = searchParams.get("grade") || "All";
    const trm = searchParams.get("term") || "All";
    const q = searchParams.get("q") || "";
    setSelectedCategory(cat);
    setActiveGrade(grd);
    setActiveSubCategory(trm);
    setSearchQuery(q);
    setCurrentPage(1);
  }, [searchParams]);

  // Smooth scroll directly to the top of results after page state renders
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (containerRef.current) {
      const navbarOffset = 100;
      const elementPosition = containerRef.current.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - navbarOffset;

      window.scrollTo({
        top: Math.max(0, offsetPosition),
        behavior: "smooth",
      });
    }
  }, [currentPage]);

  // 1. Dynamic category detection based on items array
  const availableCategories = useMemo(() => {
    if (!items || items.length === 0) return [];
    const presentCategories = Array.from(new Set(items.map((item) => item.category)));
    const ordered = STANDARD_CATEGORIES.filter((cat) => presentCategories.includes(cat as any)) as string[];

    presentCategories.forEach((cat) => {
      if (!ordered.includes(cat)) ordered.push(cat);
    });

    return ordered;
  }, [items]);

  // Fallback to active available category ("All" allowed when searching)
  const currentCategory = useMemo(() => {
    if (selectedCategory === "All") return "All";
    if (selectedCategory && availableCategories.includes(selectedCategory)) {
      return selectedCategory;
    }
    return availableCategories[0] || "";
  }, [selectedCategory, availableCategories]);

  // 2. Subcategories for School Exam Papers
  const availableSubCategories = useMemo(() => {
    if (currentCategory !== "School Exam Papers") return [];
    const existingTerms = SCHOOL_TERMS.filter((term) =>
      items.some(
        (i) => i.category === "School Exam Papers" && i.subCategory === term
      )
    );
    return existingTerms.length > 0 ? ["All", ...existingTerms] : [];
  }, [items, currentCategory]);

  // 3. Filter grades for active category and subcategory
  const availableGrades = useMemo(() => {
    const categoryItems = items.filter((i) => {
      if (currentCategory !== "All" && i.category !== currentCategory) return false;
      if (
        currentCategory === "School Exam Papers" &&
        activeSubCategory !== "All" &&
        i.subCategory !== activeSubCategory
      ) {
        return false;
      }
      return true;
    });

    const uniqueGrades = Array.from(new Set(categoryItems.map((i) => i.grade)));

    uniqueGrades.sort((a, b) => {
      const numA = parseInt(a.replace(/\D/g, "")) || 0;
      const numB = parseInt(b.replace(/\D/g, "")) || 0;
      return numA - numB;
    });

    return uniqueGrades.length > 0 ? ["All", ...uniqueGrades] : ["All"];
  }, [items, currentCategory, activeSubCategory]);

  // 4. Final Filtered Items
  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (currentCategory !== "All" && item.category !== currentCategory) return false;
      if (
        currentCategory === "School Exam Papers" &&
        activeSubCategory !== "All" &&
        item.subCategory !== activeSubCategory
      ) {
        return false;
      }
      if (activeGrade !== "All" && item.grade !== activeGrade) {
        return false;
      }
      if (q) {
        const haystack = `${item.title} ${item.description || ""} ${item.grade} ${item.category}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [items, currentCategory, activeSubCategory, activeGrade, searchQuery]);

  // 5. Pagination Logic (12 items per page)
  const totalPages = Math.ceil(filteredItems.length / ITEMS_PER_PAGE);
  const paginatedItems = filteredItems.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleCategorySelect = (cat: string) => {
    setSelectedCategory(cat);
    setActiveSubCategory("All");
    setActiveGrade("All");
    setCurrentPage(1);
    updateUrlParams({ category: cat, grade: "All", term: "All", q: searchQuery });
  };

  const handleGradeSelect = (g: string) => {
    setActiveGrade(g);
    setCurrentPage(1);
    updateUrlParams({ category: currentCategory, grade: g, term: activeSubCategory, q: searchQuery });
  };

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    setCurrentPage(1);
    updateUrlParams({ category: currentCategory, grade: activeGrade, term: activeSubCategory, q: val });
  };

  if (availableCategories.length === 0) {
    return (
      <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-12 text-center backdrop-blur-md">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/5 border border-white/10 mb-4">
          <EmptyVaultIcon />
        </div>
        <h3 className="font-display text-lg font-bold text-white">
          {isTamil ? "பதிவிறக்கங்கள் எதுவும் இல்லை" : "No Downloads Available"}
        </h3>
        <p className="mt-1 text-xs text-slate-400 max-w-sm mx-auto font-medium">
          {isTamil
            ? "ICT பாடக் குறிப்புகள், கடந்தகால வினாத்தாள்கள் மற்றும் மாதிரித் தாள்கள் வெளியிடப்பட்டவுடன் இங்கே தோன்றும்."
            : "ICT study materials, past papers, and model tutes will appear here as soon as they are published."}
        </p>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="space-y-8 select-none">
      {/* SEARCH BAR + QUICK RESET */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2">
            <SearchIcon />
          </span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder={
              isTamil
                ? "ஆண்டு, பாடம், Python, SQL, தரம் 11 எனத் தேடுங்கள்..."
                : "Search by year, topic, Python, SQL, Grade 11..."
            }
            className="w-full rounded-xl border border-white/10 bg-slate-900/90 pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-400 outline-none transition focus:border-[#8a00c2] focus:ring-1 focus:ring-[#8a00c2]"
          />
        </div>
        <div className="flex items-center gap-3 text-xs font-mono text-slate-400">
          <span>
            {isTamil ? (
              <>
                <strong className="text-white">{filteredItems.length}</strong> கோப்புகள்
              </>
            ) : (
              <>
                Showing <strong className="text-white">{filteredItems.length}</strong> files
              </>
            )}
          </span>
          {(searchQuery || activeGrade !== "All" || currentCategory === "All") && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveGrade("All");
                setActiveSubCategory("All");
                setSelectedCategory(availableCategories[0] || "");
                setCurrentPage(1);
                updateUrlParams({});
              }}
              className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-bold text-slate-300 hover:bg-white/10 hover:text-white transition"
            >
              {isTamil ? "மீட்டமை" : "Reset"}
            </button>
          )}
        </div>
      </div>

      {/* CATEGORY FOLDER TABS */}
      <div className="flex flex-wrap items-center gap-3 border-b border-white/10 pb-4">
        <button
          onClick={() => handleCategorySelect("All")}
          className={`group relative flex items-center gap-2 rounded-2xl border px-4 py-3 text-xs sm:text-sm font-bold transition-all duration-300 ${
            currentCategory === "All"
              ? "border-[#8a00c2] bg-gradient-to-r from-[#8a00c2]/30 to-purple-950/80 text-white shadow-lg shadow-[#8a00c2]/20 ring-1 ring-[#8a00c2]/50"
              : "border-white/10 bg-slate-900/80 text-slate-400 hover:border-slate-700 hover:bg-slate-900 hover:text-white"
          }`}
        >
          <span>{isTamil ? "அனைத்துக் கோப்புகள்" : "All Files"}</span>
          <span
            className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-extrabold ${
              currentCategory === "All"
                ? "bg-[#f0822b] text-slate-950"
                : "bg-white/5 text-slate-500"
            }`}
          >
            {items.length}
          </span>
        </button>

        {availableCategories.map((cat) => {
          const isActive = currentCategory === cat;
          const count = items.filter((i) => i.category === cat).length;

          return (
            <button
              key={cat}
              onClick={() => handleCategorySelect(cat)}
              className={`group relative flex items-center gap-2.5 rounded-2xl border px-5 py-3 text-xs sm:text-sm font-bold transition-all duration-300 ${
                isActive
                  ? "border-[#8a00c2] bg-gradient-to-r from-[#8a00c2]/30 to-purple-950/80 text-white shadow-lg shadow-[#8a00c2]/20 ring-1 ring-[#8a00c2]/50"
                  : "border-white/10 bg-slate-900/80 text-slate-400 hover:border-slate-700 hover:bg-slate-900 hover:text-white"
              }`}
            >
              <FolderIcon active={isActive} />
              <span>{isTamil ? CATEGORY_TA[cat] || cat : cat}</span>
              <span
                className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-extrabold transition-colors ${
                  isActive
                    ? "bg-[#f0822b] text-slate-950"
                    : "bg-white/5 text-slate-500 group-hover:bg-white/10 group-hover:text-slate-300"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* SUB-CATEGORY & GRADE FILTERS */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-white/10 bg-slate-900/60 p-4 backdrop-blur-md">
        {currentCategory === "School Exam Papers" && availableSubCategories.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400 mr-1">
              {isTamil ? "தவணை:" : "Term:"}
            </span>
            {availableSubCategories.map((sub) => {
              const isSubActive = activeSubCategory === sub;
              return (
                <button
                  key={sub}
                  onClick={() => {
                    setActiveSubCategory(sub);
                    setActiveGrade("All");
                    setCurrentPage(1);
                    updateUrlParams({ category: currentCategory, grade: "All", term: sub, q: searchQuery });
                  }}
                  className={`rounded-xl px-3.5 py-1.5 font-mono text-xs font-bold transition-all ${
                    isSubActive
                      ? "bg-[#f0822b] text-slate-950 shadow-md shadow-[#f0822b]/20"
                      : "bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {sub === "All"
                    ? isTamil
                      ? "அனைத்துத் தவணைகள்"
                      : "All Terms"
                    : isTamil
                    ? TERM_TA[sub] || sub
                    : sub}
                </button>
              );
            })}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400 mr-1">
            {isTamil ? "தரம்:" : "Grade:"}
          </span>
          {availableGrades.map((g) => {
            const isGradeActive = activeGrade === g;
            return (
              <button
                key={g}
                onClick={() => handleGradeSelect(g)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
                  isGradeActive
                    ? "bg-[#8a00c2] text-white shadow-md shadow-[#8a00c2]/30"
                    : "bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10 hover:text-white"
                }`}
              >
                {g === "All"
                  ? isTamil
                    ? "அனைத்து தரங்கள்"
                    : "All Grades"
                  : isTamil
                  ? g.replace(/^Grade\b/, "தரம்")
                  : g}
              </button>
            );
          })}
        </div>
      </div>

      {/* ITEMS GRID */}
      {filteredItems.length > 0 ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {paginatedItems.map((item) => (
              <div
                key={item.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-slate-900/90 p-6 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#8a00c2]/50 hover:bg-slate-900"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="rounded-lg bg-[#8a00c2]/20 border border-[#8a00c2]/30 px-2.5 py-1 font-mono text-[10px] font-bold text-purple-300 uppercase">
                        {item.grade}
                      </span>
                      {item.subCategory && (
                        <span className="rounded-lg bg-[#f0822b]/10 border border-[#f0822b]/30 px-2.5 py-1 font-mono text-[10px] font-bold text-[#f0822b] uppercase">
                          {item.subCategory}
                        </span>
                      )}
                      {item.comingSoon && (
                        <span className="rounded-lg bg-amber-500/15 border border-amber-500/30 px-2.5 py-1 font-mono text-[10px] font-bold text-amber-300 uppercase">
                          {isTamil ? "விரைவில் பதிவேற்றப்படும்" : "Pending Upload"}
                        </span>
                      )}
                    </div>
                    {item.fileSize && (
                      <span className="font-mono text-[11px] text-slate-500 font-semibold">
                        {item.fileSize}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-base font-bold text-white transition-colors group-hover:text-[#f0822b] leading-snug">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="mt-2 text-xs text-slate-400 font-medium leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                  {item.comingSoon || !item.fileUrl ? (
                    <a
                      href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
                        `Hi Lavanya Teacher, could you please share the ${item.title} (${item.grade}) ICT past paper?`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-bold text-emerald-300 transition hover:bg-emerald-500/20"
                    >
                      {isTamil ? "WhatsApp இல் கேட்க →" : "Request via WhatsApp →"}
                    </a>
                  ) : item.fileUrl.endsWith(".html") ? (
                    <a
                      href={item.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#8a00c2] px-4 py-2 text-xs font-bold text-white shadow-md shadow-[#8a00c2]/20 transition-all hover:bg-[#7200a3]"
                    >
                      <ViewIcon />
                      <span>{isTamil ? "அச்சிடக்கூடிய தாளைத் திற →" : "Open Printable Sheet →"}</span>
                    </a>
                  ) : (
                    <>
                      <a
                        href={item.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-bold text-slate-300 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white"
                      >
                        <ViewIcon />
                        <span>{isTamil ? "பார்வையிடு" : "Preview"}</span>
                      </a>

                      <a
                        href={item.fileUrl}
                        download={item.fileName || item.title}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#8a00c2] px-4 py-2 text-xs font-bold text-white shadow-md shadow-[#8a00c2]/20 transition-all hover:bg-[#7200a3] hover:scale-105"
                      >
                        <DownloadIcon />
                        <span>{isTamil ? "பதிவிறக்கு" : "Download"}</span>
                      </a>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* PAGINATION CONTROLS */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-white/10 pt-6 mt-8">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="rounded-xl border border-white/10 bg-slate-900 px-5 py-2.5 text-xs font-bold text-white transition-all hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {isTamil ? "← முந்தைய பக்கம்" : "← Previous Page"}
              </button>

              <span className="font-mono text-xs font-bold text-slate-400 bg-slate-900 px-4 py-2 rounded-xl border border-white/5">
                {isTamil ? `பக்கம் ${currentPage} / ${totalPages}` : `Page ${currentPage} of ${totalPages}`}
              </span>

              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="rounded-xl border border-white/10 bg-[#8a00c2] px-5 py-2.5 text-xs font-bold text-white transition-all hover:bg-[#7200a3] disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-[#8a00c2]/20"
              >
                {isTamil ? "அடுத்த பக்கம் →" : "Next Page →"}
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-8 text-center backdrop-blur-md">
          <p className="font-mono text-xs font-semibold text-slate-400">
            {isTamil
              ? "உங்கள் தேடல் அல்லது தெரிவுக்குப் பொருத்தமான கோப்புகள் எதுவும் இல்லை."
              : "No downloadable materials match your current search or filter."}
          </p>
        </div>
      )}
    </div>
  );
}
