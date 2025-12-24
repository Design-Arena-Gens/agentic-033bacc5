import { order } from "@/lib/data";
import type { SupportedLocale } from "@/lib/translations";
import { translations } from "@/lib/translations";

type AddressCardProps = {
  locale: SupportedLocale;
};

const addressLayout: Array<{
  type: "shipping" | "billing";
  address: typeof order.shippingAddress;
}> = [
  { type: "shipping", address: order.shippingAddress },
  { type: "billing", address: order.billingAddress }
];

export function AddressCards({ locale }: AddressCardProps) {
  const t = translations[locale];

  return (
    <section className="grid gap-6 md:grid-cols-2">
      {addressLayout.map(({ type, address }) => (
        <div
          key={type}
          className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm transition hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-500">
              {type === "shipping"
                ? t.shippingAddressTitle
                : t.billingAddressTitle}
            </h3>
            <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-600 dark:bg-brand-900/40 dark:text-brand-200">
              {type === "shipping" ? "Priority" : "Invoice"}
            </span>
          </div>
          <address className="mt-4 space-y-1 text-sm not-italic text-neutral-600 dark:text-neutral-300">
            <p className="text-base font-semibold text-neutral-800 dark:text-neutral-100">
              {address.name}
            </p>
            <p>{address.street}</p>
            <p>
              {address.city}, {address.state} {address.postalCode}
            </p>
            <p>{address.country}</p>
            <p className="mt-2 text-neutral-500 dark:text-neutral-400">
              {address.phone}
            </p>
          </address>
        </div>
      ))}
    </section>
  );
}
