import { format } from "date-fns";
import { order } from "@/lib/data";
import type { SupportedLocale } from "@/lib/translations";
import { translations } from "@/lib/translations";

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR"
});

type OrderSummaryProps = {
  locale: SupportedLocale;
};

export function OrderSummary({ locale }: OrderSummaryProps) {
  const t = translations[locale];
  const orderDate = format(order.orderDateISO, "d MMMM yyyy");

  const subtotal = order.subtotal;
  const tax = order.tax;
  const shipping = order.shipping;
  const total = subtotal + tax + shipping;

  return (
    <section className="rounded-3xl border border-neutral-200 bg-white p-8 shadow-lg shadow-brand-500/10 dark:border-neutral-800 dark:bg-neutral-900">
      <header className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold tracking-tight text-brand-700 dark:text-brand-300">
          {t.orderSummaryTitle}
        </h2>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          {t.orderNumberLabel}: {order.orderNumber}
        </p>
      </header>

      <dl className="mt-6 grid gap-4 text-sm text-neutral-600 dark:text-neutral-300 sm:grid-cols-3">
        <div>
          <dt className="font-semibold uppercase tracking-wide text-neutral-400 dark:text-neutral-500">
            {t.orderDateLabel}
          </dt>
          <dd className="mt-1 text-base text-neutral-700 dark:text-neutral-100">
            {orderDate}
          </dd>
        </div>
        <div>
          <dt className="font-semibold uppercase tracking-wide text-neutral-400 dark:text-neutral-500">
            {t.paymentMethodLabel}
          </dt>
          <dd className="mt-1 text-base text-neutral-700 dark:text-neutral-100">
            {order.paymentMethod}
          </dd>
        </div>
        <div>
          <dt className="font-semibold uppercase tracking-wide text-neutral-400 dark:text-neutral-500">
            {t.shippingLabel}
          </dt>
          <dd className="mt-1 text-base text-neutral-700 dark:text-neutral-100">
            {shipping === 0 ? "FREE" : currencyFormatter.format(shipping)}
          </dd>
        </div>
      </dl>

      <div className="mt-8">
        <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-neutral-400 dark:text-neutral-500">
          {t.itemsTitle}
        </h3>
        <ul className="mt-4 space-y-4">
          {order.items.map((item) => (
            <li
              key={item.id}
              className="flex flex-col gap-4 rounded-2xl border border-neutral-100 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-950/40 sm:flex-row sm:items-start sm:gap-6"
            >
              <div className="h-16 w-16 flex-shrink-0 rounded-xl bg-gradient-to-br from-brand-100 to-brand-200 dark:from-brand-800/40 dark:to-brand-900/40" />
              <div className="flex flex-1 flex-col gap-2">
                <div>
                  <p className="text-base font-semibold text-neutral-800 dark:text-neutral-100">
                    {item.name[locale]}
                  </p>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    {item.description[locale]}
                  </p>
                </div>
                <div className="flex items-center gap-6 text-sm">
                  <span className="font-medium text-neutral-700 dark:text-neutral-200">
                    {t.priceLabel}: {currencyFormatter.format(item.price)}
                  </span>
                  <span className="text-neutral-500 dark:text-neutral-400">
                    {t.quantityLabel}: {item.quantity}
                  </span>
                  <span className="font-semibold text-neutral-800 dark:text-neutral-100">
                    {t.totalLabel}:{" "}
                    {currencyFormatter.format(item.price * item.quantity)}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 space-y-3 text-sm text-neutral-600 dark:text-neutral-300">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>{currencyFormatter.format(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>{t.taxLabel}</span>
          <span>{currencyFormatter.format(tax)}</span>
        </div>
        <div className="flex justify-between">
          <span>{t.shippingLabel}</span>
          <span>
            {shipping === 0 ? "FREE" : currencyFormatter.format(shipping)}
          </span>
        </div>
        <div className="h-px bg-gradient-to-r from-transparent via-neutral-200 to-transparent dark:via-neutral-700" />
        <div className="flex justify-between text-base font-semibold text-neutral-800 dark:text-neutral-100">
          <span>{t.grandTotalLabel}</span>
          <span>{currencyFormatter.format(total)}</span>
        </div>
      </div>
    </section>
  );
}
