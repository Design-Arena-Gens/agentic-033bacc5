"use client";

import { useMemo, useState } from "react";
import { LanguageToggle } from "@/components/language-toggle";
import { OrderSummary } from "@/components/order-summary";
import { ThemeToggle } from "@/components/theme-toggle";
import { AddressCards } from "@/components/address-card";
import { InsightPanels } from "@/components/insight-panels";
import { RecommendedGrid } from "@/components/recommended-grid";
import type { SupportedLocale } from "@/lib/translations";
import { translations } from "@/lib/translations";

const heroBackground =
  "relative isolate overflow-hidden rounded-[40px] border border-brand-100 bg-gradient-to-br from-brand-100 via-white to-brand-200 p-8 shadow-2xl shadow-brand-500/20 dark:border-brand-900/50 dark:from-brand-950 dark:via-neutral-950 dark:to-brand-900";

export default function Page() {
  const [locale, setLocale] = useState<SupportedLocale>("en");
  const t = useMemo(() => translations[locale], [locale]);

  return (
    <main className="mx-auto max-w-6xl space-y-10 px-4 py-12 md:py-16">
      <header className="flex flex-col-reverse gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-500 dark:text-brand-300">
            Luxveda Hub
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 md:text-4xl">
            {t.heading}
          </h1>
          <p className="mt-3 max-w-xl text-base text-neutral-600 dark:text-neutral-300">
            {t.subheading}
          </p>
        </div>
        <div className="flex items-center justify-end gap-3">
          <ThemeToggle />
          <LanguageToggle initial={locale} onChange={setLocale} />
        </div>
      </header>

      <div className={heroBackground}>
        <div className="absolute -top-24 right-10 h-48 w-48 rounded-full bg-brand-200/50 blur-3xl dark:bg-brand-700/30" />
        <div className="absolute bottom-0 left-10 h-28 w-28 rounded-full bg-brand-300/40 blur-2xl dark:bg-brand-500/20" />
        <div className="relative flex flex-col gap-10 lg:flex-row">
          <div className="flex-1 space-y-8">
            <OrderSummary locale={locale} />
            <AddressCards locale={locale} />
          </div>
          <div className="flex-1 space-y-6">
            <InsightPanels locale={locale} />
            <div className="rounded-3xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-500">
                Timeline
              </h3>
              <ol className="mt-6 space-y-6">
                {[
                  {
                    label: locale === "hi" ? "ऑर्डर प्राप्त हुआ" : "Order received",
                    time: "12:34 PM"
                  },
                  {
                    label:
                      locale === "hi"
                        ? "कलात्मक रूप से पैक किया जा रहा है"
                        : "Artisan packing in progress",
                    time: "03:20 PM"
                  },
                  {
                    label:
                      locale === "hi"
                        ? "शिपमेंट पिकअप अनुसूचित"
                        : "Shipment pickup scheduled",
                    time: "08:00 PM"
                  }
                ].map((step, index) => (
                  <li key={step.label} className="relative pl-8">
                    <span className="absolute left-0 top-0 flex h-6 w-6 items-center justify-center rounded-full border border-brand-500 bg-brand-500 text-xs font-bold text-white shadow">
                      {index + 1}
                    </span>
                    <p className="font-semibold text-neutral-800 dark:text-neutral-100">
                      {step.label}
                    </p>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400">
                      {locale === "hi" ? "आज" : "Today"} · {step.time} IST
                    </p>
                  </li>
                ))}
              </ol>
              <div className="mt-6 flex gap-3">
                <button className="flex-1 rounded-full bg-brand-600 px-4 py-3 text-sm font-semibold text-white shadow transition hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-300 dark:bg-brand-400 dark:text-brand-950 dark:hover:bg-brand-300">
                  {t.actionTrack}
                </button>
                <button className="flex-1 rounded-full border border-neutral-200 px-4 py-3 text-sm font-semibold text-neutral-700 transition hover:border-brand-400 hover:text-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-300 dark:border-neutral-700 dark:text-neutral-200">
                  {t.actionContinue}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <RecommendedGrid locale={locale} />
    </main>
  );
}
