"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const SESSION_KEY = "tb_analytics_sid";

function getSessionId(): string {
  try {
    let sid = sessionStorage.getItem(SESSION_KEY);
    if (!sid) {
      sid = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
      sessionStorage.setItem(SESSION_KEY, sid);
    }
    return sid;
  } catch {
    return `s-${Date.now().toString(36)}`;
  }
}

export default function AnalyticsTracker() {
  const pathname = usePathname();
  const lastTrackedRef = useRef<string>("");

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;
    try {
      if (localStorage.getItem("tb_analytics_ignore") === "true") return;
    } catch {
      // ignore
    }
    if (lastTrackedRef.current === pathname) return;
    lastTrackedRef.current = pathname;

    const sessionId = getSessionId();
    let language = "en";
    try {
      const savedLang = localStorage.getItem("topbright_lang");
      if (savedLang === "ta" || savedLang === "en") language = savedLang;
    } catch {
      // ignore
    }

    fetch("/api/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        path: pathname,
        referrer: typeof document !== "undefined" ? document.referrer : "",
        sessionId,
        language,
      }),
      keepalive: true,
    }).catch(() => {
      // silently ignore tracking failures
    });
  }, [pathname]);

  return null;
}
