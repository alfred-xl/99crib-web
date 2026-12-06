"use client";

import { Check, MessageCircle } from "lucide-react";
import { useSyncExternalStore, type ReactNode } from "react";
import type { Listing } from "@/data/listings";

export const BOOKING_WHATSAPP_NUMBER = "2349047489634";

const PLAN_CHANGE_EVENT = "listing-plan-change";

// The chosen stay length lives in the URL hash (#6-months) so a shared link opens on that plan.
function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener(PLAN_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener(PLAN_CHANGE_EVENT, onChange);
  };
}

function naira(value: number) {
  return `₦${value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}

type PriceBoxProps = {
  listing: Pick<Listing, "property" | "room" | "price" | "unitLine" | "summary" | "estimatedTotal" | "plans" | "planLegend" | "fees">;
  enquiryUrl: string;
  children?: ReactNode;
};

export default function ListingPriceBox({ listing, enquiryUrl, children }: PriceBoxProps) {
  const plans = listing.plans ?? [];
  const hasPlans = plans.length > 1;
  const hash = useSyncExternalStore(subscribe, () => window.location.hash.slice(1), () => "");
  const plan = hasPlans ? plans.find((item) => item.id === hash) ?? plans[0] : null;

  function choosePlan(id: string) {
    const { pathname, search } = window.location;
    // The default plan keeps a clean URL; other plans are written to the hash.
    window.history.replaceState(null, "", id === plans[0].id ? `${pathname}${search}` : `#${id}`);
    window.dispatchEvent(new Event(PLAN_CHANGE_EVENT));
  }

  const amount = plan?.amount ?? listing.price?.amount;
  const period = plan?.period ?? listing.price?.period;
  const unitLine = plan?.unitLine ?? listing.unitLine;

  let summary = listing.summary;
  let estimatedTotal = listing.estimatedTotal;
  if (plan) {
    const fees = (listing.fees ?? []).map((fee) => ({ label: fee.label, value: fee.rate ? Math.round(plan.value * fee.rate) : fee.amount ?? 0 }));
    summary = [{ label: plan.rentLabel ?? `Rent (${plan.label})`, value: plan.amount }, ...fees.map((fee) => ({ label: fee.label, value: naira(fee.value) }))];
    estimatedTotal = naira(plan.value + fees.reduce((total, fee) => total + fee.value, 0));
  }

  const message = `Hi 99 Crib, I'd like to book ${listing.property} - ${listing.room}${plan ? ` ${plan.bookingNote ?? `for ${plan.label}`}` : ""}.`;
  const whatsappUrl = `https://wa.me/${BOOKING_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <div className="rounded-[1.4rem] border border-gray-200 bg-white p-[1.6rem] shadow-xl shadow-brand/10">
      {hasPlans && (
        <fieldset className="mb-5">
          <legend className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">{listing.planLegend ?? "Stay length"}</legend>
          <div className="grid gap-1 rounded-xl bg-section p-1" style={{ gridTemplateColumns: `repeat(${plans.length}, minmax(0, 1fr))` }}>
            {plans.map((item) => (
              <label key={item.id} className="relative">
                <input
                  type="radio"
                  name="stay-length"
                  value={item.id}
                  checked={item.id === plan?.id}
                  onChange={() => choosePlan(item.id)}
                  className="peer sr-only"
                />
                <span className={`block cursor-pointer whitespace-nowrap rounded-lg py-2 text-center font-semibold text-gray-600 transition-colors hover:text-navy peer-checked:bg-white peer-checked:text-brand peer-checked:shadow-sm peer-focus-visible:ring-2 peer-focus-visible:ring-brand/40 ${plans.length > 3 ? "px-1 text-[0.8rem]" : "px-2 text-sm"}`}>
                  {item.label}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div aria-live="polite">
        <p className="text-[2rem] font-extrabold leading-tight text-navy">
          {amount ?? "Price on request"}
          {period && <span className="ml-1 text-lg font-medium text-gray-500">{period}</span>}
        </p>
        <p className="mt-2 text-gray-500">{unitLine}</p>
      </div>

      {summary.length > 0 && (
        <dl className="mt-6 space-y-3 border-t border-gray-100 pt-5">
          {summary.map((item) => (
            <div key={item.label} className="flex justify-between gap-3 text-sm sm:text-base">
              <dt className="text-gray-600">{item.label}</dt>
              <dd className="shrink-0 font-semibold text-navy">{item.value}</dd>
            </div>
          ))}
          {estimatedTotal && (
            <div className="flex justify-between gap-3 border-t border-dashed border-gray-200 pt-4 text-lg font-bold">
              <dt className="text-navy">Estimated total</dt>
              <dd className="text-brand">{estimatedTotal}</dd>
            </div>
          )}
        </dl>
      )}
      {estimatedTotal && <p className="mt-5 text-sm leading-6 text-gray-500">Estimate only. The exact amount, including any property fees, is shown in the app before you pay.</p>}
      {listing.price && (
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3.5 font-semibold text-white shadow-lg shadow-brand/20 transition-colors hover:bg-brand-dark">
          <Check aria-hidden="true" size={20} /> Book now on WhatsApp
        </a>
      )}
      <a href={enquiryUrl} className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 font-semibold ${listing.price ? "mt-3 border border-gray-200 text-navy hover:border-brand/30 hover:text-brand" : "mt-6 bg-brand text-white hover:bg-brand-dark"}`}>
        <MessageCircle aria-hidden="true" size={20} /> Ask about this room
      </a>
      {children}
    </div>
  );
}
