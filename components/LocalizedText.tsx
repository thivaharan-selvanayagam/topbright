"use client";

import { useLanguage } from "@/components/LanguageProvider";

export function T({ en, ta }: { en: string; ta: string }) {
  const { isTamil } = useLanguage();
  return <>{isTamil ? ta : en}</>;
}
