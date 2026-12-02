"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const primaryLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/timetable", label: "Timetable" },
];

const resourceLinks = [
  { href: "/downloads", label: "Downloads", desc: "Past papers, books & sheets" },
  { href: "/notes", label: "Notes", desc: "School syllabus unit notes" },
  { href: "/exams", label: "Quizzes", desc: "MCQ practice & unit exams" },
  { href: "/tools", label: "ICT Tools", desc: "Binary converter & logic gates" },
  { href: "/videos", label: "Videos", desc: "Recorded lesson archive" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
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

  // Close menus on route change
  useEffect(() => {
    setResourcesOpen(false);
    setOpen(false);
  }, [pathname]);

  // Close desktop dropdown on outside click or Escape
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
      <div className="container-page flex h-16 items-center justify-between gap-4">
        {/* Brand Nav Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src="/logo_nav.png"
            alt="Top Bright Academy Logo"
            width={480}
            height={112}
            className="h-14 w-auto object-contain py-1"
            priority
          />
        </Link>

        {/* Desktop Navigation Links (5 items) */}
        <nav className="hidden items-center gap-7 md:flex">
          {primaryLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-sm transition-colors focus-ring ${
                pathname === l.href
                  ? "font-medium text-[#f0822b]"
                  : "text-slate-300 hover:text-[#f0822b]"
              }`}
            >
              {l.label}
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
              className={`inline-flex items-center gap-1.5 text-sm transition-colors focus-ring ${
                isResourceActive || resourcesOpen
                  ? "font-medium text-[#f0822b]"
                  : "text-slate-300 hover:text-[#f0822b]"
              }`}
            >
              <span>Resources</span>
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
                          {r.label}
                        </span>
                        <span className="block text-[11px] text-slate-400 mt-0.5">
                          {r.desc}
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
            className={`text-sm transition-colors focus-ring ${
              pathname === "/contact"
                ? "font-medium text-[#f0822b]"
                : "text-slate-300 hover:text-[#f0822b]"
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Desktop Action Buttons: [Enroll] [Student Login] */}
        <div className="hidden items-center gap-2.5 md:flex shrink-0">
          <Link
            href="/enroll"
            className="rounded-md bg-[#f0822b] px-4 py-2 text-sm font-semibold text-slate-950 shadow-sm shadow-[#f0822b]/20 transition hover:bg-[#df7420] focus-ring"
          >
            Enroll
          </Link>

          {session?.loggedIn ? (
            <>
              <Link
                href="/dashboard"
                className="rounded-md border border-[#8a00c2]/50 px-3 py-1.5 text-sm text-slate-200 hover:text-[#f0822b]"
              >
                {session.name?.split(" ")[0] ?? "Dashboard"}
              </Link>
              <button
                onClick={handleLogout}
                className="rounded-md border border-white/15 px-3 py-1.5 text-sm text-slate-300 hover:border-[#f0822b] hover:text-[#f0822b] focus-ring"
              >
                Log out
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="rounded-md bg-[#8a00c2] px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-[#7200a3] focus-ring"
            >
              Student Login
            </Link>
          )}
        </div>

        {/* Mobile Toggle Button */}
        <button
          className="flex h-9 w-9 items-center justify-center rounded-md text-slate-200 hover:text-[#f0822b] md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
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
                {l.label}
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
                <span>Resources</span>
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
                      {r.label}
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
              Contact
            </Link>

            {/* Mobile Action Buttons */}
            <div className="mt-2 border-t border-[#8a00c2]/30 pt-3 flex flex-col gap-2.5 px-2">
              <Link
                href="/enroll"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center rounded-md bg-[#f0822b] px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-[#df7420]"
              >
                Enroll
              </Link>

              {session?.loggedIn ? (
                <div className="flex items-center justify-between pt-1">
                  <Link href="/dashboard" onClick={() => setOpen(false)} className="text-sm text-slate-200">
                    {session.name} — Dashboard
                  </Link>
                  <button onClick={handleLogout} className="text-sm text-[#f0822b]">
                    Log out
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center rounded-md bg-[#8a00c2] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#7200a3]"
                >
                  Student Login
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
