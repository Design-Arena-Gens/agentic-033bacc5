import type { SupportedLocale } from "@/lib/translations";
import { translations } from "@/lib/translations";

type InsightPanelsProps = {
  locale: SupportedLocale;
};

export function InsightPanels({ locale }: InsightPanelsProps) {
  const t = translations[locale];

  return (
    <section className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-3xl border border-brand-100 bg-brand-50/70 p-6 shadow-inner dark:border-brand-800/60 dark:bg-brand-900/40">
        <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600 dark:text-brand-200">
          {t.orderUpdatesTitle}
        </h3>
        <p className="mt-3 text-base text-brand-800 dark:text-brand-100">
          {t.orderUpdatesCopy}
        </p>
      </div>

      <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
        <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-500">
          {t.helpTitle}
        </h3>
        <p className="mt-3 text-base text-neutral-600 dark:text-neutral-300">
          {t.helpCopy}
        </p>
        <div className="mt-4 flex gap-3">
          <a
            href="https://wa.me/919000012345"
            className="rounded-full border border-brand-500 bg-brand-500 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-400 dark:border-brand-400 dark:bg-brand-400 dark:text-brand-950"
          >
            WhatsApp
          </a>
          <a
            href="mailto:care@luxveda.com"
            className="rounded-full border border-neutral-200 px-4 py-2 text-sm font-semibold text-neutral-700 hover:border-brand-500 hover:text-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-400 dark:border-neutral-700 dark:text-neutral-200"
          >
            care@luxveda.com
          </a>
        </div>
      </div>
    </section>
  );
}
