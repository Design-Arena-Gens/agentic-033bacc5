"use client";

import { useEffect, useState } from "react";
import type { SupportedLocale } from "@/lib/translations";

type LanguageToggleProps = {
  onChange?: (locale: SupportedLocale) => void;
  initial?: SupportedLocale;
};

const labels: Record<SupportedLocale, string> = {
  en: "English",
  hi: "हिन्दी"
};

export function LanguageToggle({
  onChange,
  initial = "en"
}: LanguageToggleProps) {
  const [locale, setLocale] = useState<SupportedLocale>(initial);

  useEffect(() => {
    onChange?.(locale);
  }, [locale, onChange]);

  return (
    <div className="flex rounded-full border border-neutral-200 bg-white p-1 shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
      {(Object.keys(labels) as SupportedLocale[]).map((value) => (
        <button
          key={value}
          type="button"
          onClick={() => setLocale(value)}
          className={`flex-1 rounded-full px-4 py-1 text-sm transition ${
            locale === value
              ? "bg-brand-500 text-white"
              : "text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
          }`}
        >
          {labels[value]}
        </button>
      ))}
    </div>
  );
}
