import { recommendedProducts } from "@/lib/data";
import type { SupportedLocale } from "@/lib/translations";
import { translations } from "@/lib/translations";

type RecommendedGridProps = {
  locale: SupportedLocale;
};

export function RecommendedGrid({ locale }: RecommendedGridProps) {
  const t = translations[locale];

  return (
    <section className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
      <header className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-neutral-800 dark:text-neutral-100">
          {t.recommendedTitle}
        </h2>
        <a
          href="#"
          className="text-sm font-medium text-brand-600 hover:text-brand-500 dark:text-brand-300"
        >
          View all
        </a>
      </header>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {recommendedProducts.map((product) => (
          <article
            key={product.id}
            className="group flex flex-col gap-3 rounded-2xl border border-neutral-100 bg-neutral-50 p-4 transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-950/40"
          >
            <div className="h-36 w-full rounded-xl bg-gradient-to-br from-brand-100 via-brand-200 to-brand-300 opacity-90 transition group-hover:opacity-100 dark:from-brand-900/50 dark:via-brand-800/40 dark:to-brand-700/40" />
            <span className="self-start rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-700 dark:bg-brand-900/60 dark:text-brand-200">
              {product.tag[locale]}
            </span>
            <h3 className="text-base font-semibold text-neutral-800 dark:text-neutral-100">
              {product.name[locale]}
            </h3>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              {product.description[locale]}
            </p>
            <div className="mt-auto flex items-center justify-between">
              <span className="text-base font-semibold text-brand-700 dark:text-brand-300">
                ₹{product.price}
              </span>
              <button
                type="button"
                className="rounded-full border border-brand-500 px-4 py-2 text-sm font-semibold text-brand-600 transition hover:bg-brand-500 hover:text-white focus:outline-none focus:ring-2 focus:ring-brand-300 dark:border-brand-300 dark:text-brand-200 dark:hover:bg-brand-300 dark:hover:text-brand-950"
              >
                Add
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
