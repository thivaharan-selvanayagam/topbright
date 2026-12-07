"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

const primaryLinks = [
  { href: "/", en: "Home", ta: "முகப்பு" },
  { href: "/about", en: "About", ta: "எங்களைப் பற்றி" },
  { href: "/timetable", en: "Timetable", ta: "நேர அட்டவணை" },
];

const resourceLinks = [
  {
    href: "/downloads",
    en: "Downloads",
    ta: "பதிவிறக்கங்கள்",
    descEn: "Past papers, books & sheets",
    descTa: "கடந்தகால வினாத்தாள்கள் & நூல்கள்",
  },
  {
    href: "/notes",
    en: "Notes",
    ta: "குறிப்புகள்",
    descEn: "School syllabus unit notes",
    descTa: "பாடத்திட்ட அலகுக் குறிப்புகள்",
  },
  {
    href: "/exams",
    en: "Quizzes",
    ta: "வினாடி வினா",
    descEn: "MCQ practice & unit exams",
    descTa: "பல்தேர்வு பயிற்சி & பரீட்சைகள்",
  },
  {
    href: "/tools",
    en: "ICT Tools",
    ta: "ICT கருவிகள்",
    descEn: "Interactive games & calculators",
    descTa: "விளையாட்டுகள் & கணிப்பான்கள்",
  },
  {
    href: "/videos",
    en: "Videos",
    ta: "வீடியோக்கள்",
    descEn: "Curated ICT tutorials",
    descTa: "பரிந்துரைக்கப்பட்ட பாட வீடியோக்கள்",
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { lang, isTamil, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  const [session, setSession] = useState<{ loggedIn: boolean; name?: string } | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isResourceActive = resourceLinks.some((r) => pathname === r.href);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then(setSession)
      .catch(() => setSession({ loggedIn: false }));
  }, [pathname]);

  useEffect(() => {
    setResourcesOpen(false);
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setResourcesOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setResourcesOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setSession({ loggedIn: false });
    router.push("/");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#8a00c2]/30 bg-[#0d0114]/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-3">
        {/* Brand Nav Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src="/logo_nav.png"
            alt="Top Bright Academy Logo"
            width={480}
            height={112}
            className="h-10 sm:h-12 md:h-14 w-auto object-contain py-1"
            priority
          />
        </Link>

        {/* Desktop Navigation Links (5 items) */}
        <nav className="hidden items-center gap-6 lg:gap-7 md:flex">
          {primaryLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-sm transition-colors focus-ring whitespace-nowrap ${
                pathname === l.href
                  ? "font-medium text-[#f0822b]"
                  : "text-slate-300 hover:text-[#f0822b]"
              }`}
            >
              {isTamil ? l.ta : l.en}
            </Link>
          ))}

          {/* Resources Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setResourcesOpen(true)}
            onMouseLeave={() => setResourcesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setResourcesOpen((v) => !v)}
              aria-expanded={resourcesOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1.5 text-sm transition-colors focus-ring whitespace-nowrap ${
                isResourceActive || resourcesOpen
                  ? "font-medium text-[#f0822b]"
                  : "text-slate-300 hover:text-[#f0822b]"
              }`}
            >
              <span>{isTamil ? "வளங்கள்" : "Resources"}</span>
              <svg
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  resourcesOpen ? "rotate-180" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </button>

            {resourcesOpen && (
              <div className="absolute left-1/2 top-full pt-2 -translate-x-1/2 w-64 z-50">
                <div
                  role="menu"
                  className="rounded-xl border border-[#8a00c2]/40 bg-[#14021f]/95 p-2 shadow-2xl shadow-black/60 backdrop-blur-md"
                >
                  {resourceLinks.map((r) => {
                    const active = pathname === r.href;
                    return (
                      <Link
                        key={r.href}
                        href={r.href}
                        role="menuitem"
                        onClick={() => setResourcesOpen(false)}
                        className={`block rounded-lg px-3.5 py-2.5 transition-colors ${
                          active
                            ? "bg-[#8a00c2]/25 text-white"
                            : "text-slate-300 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <span
                          className={`block text-sm font-semibold ${
                            active ? "text-[#f0822b]" : "text-white"
                          }`}
                        >
                          {isTamil ? r.ta : r.en}
                        </span>
                        <span className="block text-[11px] text-slate-400 mt-0.5">
                          {isTamil ? r.descTa : r.descEn}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/contact"
            className={`text-sm transition-colors focus-ring whitespace-nowrap ${
              pathname === "/contact"
                ? "font-medium text-[#f0822b]"
                : "text-slate-300 hover:text-[#f0822b]"
            }`}
          >
            {isTamil ? "தொடர்புக்கு" : "Contact"}
          </Link>
        </nav>

        {/* Desktop Actions: [EN|தமிழ்] [Enroll] [Student Login] */}
        <div className="hidden items-center gap-2.5 md:flex shrink-0">
          {/* Language Switcher */}
          <div
            role="group"
            aria-label="Language Switcher"
            className="inline-flex items-center rounded-lg border border-white/15 bg-white/5 p-0.5 text-xs font-bold"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`rounded-md px-2 py-1 transition ${
                lang === "en" ? "bg-white text-slate-950" : "text-slate-300 hover:text-white"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("ta")}
              className={`rounded-md px-2 py-1 transition ${
                lang === "ta" ? "bg-[#f0822b] text-slate-950" : "text-slate-300 hover:text-white"
              }`}
            >
              தமிழ்
            </button>
          </div>

          {session?.loggedIn ? (
            <>
              <Link
                href="/dashboard"
                className="rounded-md border border-[#8a00c2]/50 px-3 py-1.5 text-sm text-slate-200 hover:text-[#f0822b] whitespace-nowrap"
              >
                {session.name?.split(" ")[0] ?? (isTamil ? "பகுதி" : "Dashboard")}
              </Link>
              <button
                onClick={handleLogout}
                className="rounded-md border border-white/15 px-3 py-1.5 text-sm text-slate-300 hover:border-[#f0822b] hover:text-[#f0822b] focus-ring whitespace-nowrap"
              >
                {isTamil ? "வெளியேறு" : "Log out"}
              </button>
            </>
          ) : (
            <>
              <Link
                href="/enroll"
                className="rounded-md bg-[#f0822b] px-4 py-2 text-sm font-semibold text-slate-950 shadow-sm shadow-[#f0822b]/20 transition hover:bg-[#df7420] focus-ring whitespace-nowrap"
              >
                {isTamil ? "பதிவு செய்க" : "Enroll"}
              </Link>
              <Link
                href="/login"
                className="rounded-md bg-[#8a00c2] px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-[#7200a3] focus-ring whitespace-nowrap"
              >
                {isTamil ? "மாணவர் உள்நுழைவு" : "Student Login"}
              </Link>
            </>
          )}
        </div>

        {/* Mobile Right Controls: Compact EN/தமிழ் + Hamburger */}
        <div className="flex items-center gap-2 md:hidden">
          <div className="inline-flex items-center rounded-lg border border-white/15 bg-white/5 p-0.5 text-[11px] font-bold">
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`rounded-md px-2 py-1 transition ${
                lang === "en" ? "bg-white text-slate-950" : "text-slate-300"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("ta")}
              className={`rounded-md px-2 py-1 transition ${
                lang === "ta" ? "bg-[#f0822b] text-slate-950" : "text-slate-300"
              }`}
            >
              தமிழ்
            </button>
          </div>

          <button
            className="flex h-9 w-9 items-center justify-center rounded-md text-slate-200 hover:text-[#f0822b]"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {open && (
        <div className="border-t border-[#8a00c2]/30 bg-[#0d0114] md:hidden">
          <div className="container-page flex flex-col gap-1 py-3">
            {primaryLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`rounded-md px-2 py-2.5 text-sm ${
                  pathname === l.href ? "font-medium text-[#f0822b]" : "text-slate-300 hover:text-white"
                }`}
              >
                {isTamil ? l.ta : l.en}
              </Link>
            ))}

            {/* Expandable Resources Section on Mobile */}
            <div>
              <button
                type="button"
                onClick={() => setMobileResourcesOpen((v) => !v)}
                aria-expanded={mobileResourcesOpen}
                className={`flex w-full items-center justify-between rounded-md px-2 py-2.5 text-sm ${
                  isResourceActive ? "font-medium text-[#f0822b]" : "text-slate-300 hover:text-white"
                }`}
              >
                <span>{isTamil ? "வளங்கள்" : "Resources"}</span>
                <svg
                  className={`h-4 w-4 transition-transform duration-200 ${
                    mobileResourcesOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </button>

              {mobileResourcesOpen && (
                <div className="ml-3 mt-1 flex flex-col gap-1 border-l border-[#8a00c2]/30 pl-3 pb-1">
                  {resourceLinks.map((r) => (
                    <Link
                      key={r.href}
                      href={r.href}
                      onClick={() => setOpen(false)}
                      className={`rounded-md px-2 py-2 text-sm ${
                        pathname === r.href
                          ? "font-medium text-[#f0822b]"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {isTamil ? r.ta : r.en}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className={`rounded-md px-2 py-2.5 text-sm ${
                pathname === "/contact" ? "font-medium text-[#f0822b]" : "text-slate-300 hover:text-white"
              }`}
            >
              {isTamil ? "தொடர்புக்கு" : "Contact"}
            </Link>

            {/* Mobile Action Buttons */}
            <div className="mt-2 border-t border-[#8a00c2]/30 pt-3 flex flex-col gap-2.5 px-2">
              {session?.loggedIn ? (
                <div className="flex items-center justify-between pt-1">
                  <Link href="/dashboard" onClick={() => setOpen(false)} className="text-sm text-slate-200">
                    {session.name} — {isTamil ? "மாணவர் பகுதி" : "Dashboard"}
                  </Link>
                  <button onClick={handleLogout} className="text-sm text-[#f0822b]">
                    {isTamil ? "வெளியேறு" : "Log out"}
                  </button>
                </div>
              ) : (
                <>
                  <Link
                    href="/enroll"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-center rounded-md bg-[#f0822b] px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-[#df7420]"
                  >
                    {isTamil ? "2027 வகுப்பில் பதிவு செய்க" : "Enroll"}
                  </Link>
                  <Link
                    href="/login"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-center rounded-md bg-[#8a00c2] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#7200a3]"
                  >
                    {isTamil ? "மாணவர் உள்நுழைவு" : "Student Login"}
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
