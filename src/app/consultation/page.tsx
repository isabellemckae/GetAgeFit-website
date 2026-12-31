import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { CalendlyEmbed } from "@/components/booking/CalendlyEmbed";
import { pageOpenGraph } from "@/lib/seo";

const CONSULTATION_TITLE = "Schedule a Consultation";
const CONSULTATION_DESCRIPTION =
  "Schedule your GetAgeFit consultation: a conversation about your goals, your history, and whether personalized coaching is the right fit for you.";

export const metadata: Metadata = {
  title: CONSULTATION_TITLE,
  description: CONSULTATION_DESCRIPTION,
  alternates: { canonical: "/consultation" },
  ...pageOpenGraph({
    title: CONSULTATION_TITLE,
    description: CONSULTATION_DESCRIPTION,
    path: "/consultation",
  }),
};

export default function ConsultationPage() {
  const hasExternalBooking =
    !!process.env.NEXT_PUBLIC_BOOKING_URL &&
    process.env.NEXT_PUBLIC_BOOKING_URL.startsWith("http");

  return (
    <Section tone="white">
      <div className="mx-auto max-w-3xl">
        {/* Client-approved consultation welcome graphic, used exactly as
            supplied (no recrop/recolor) — served unoptimized so the
            original file is delivered byte-for-byte; responsive sizing
            is CSS-only. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/consultation/welcome.webp"
          alt="Your next chapter can be your strongest. Get Age Fit is the place to feel welcomed, encouraged, and supported as you become your best. Thank you for taking this positive step toward becoming stronger and more capable as you age. I'm looking forward to meeting you. To schedule your complimentary, no-obligation consultation, simply choose a convenient day and time below. — Theo Thurston"
          width={1754}
          height={896}
          className="w-full h-auto"
        />

        <div className="mt-6 md:mt-8">
          {hasExternalBooking ? (
            <div className="overflow-hidden rounded-xl2 border-t-4 border-plum-600 shadow-card">
              <CalendlyEmbed url={process.env.NEXT_PUBLIC_BOOKING_URL!} />
            </div>
          ) : (
            <div className="rounded-xl2 border-t-4 border-plum-600 bg-white p-8 shadow-card">
              <ConsultationForm />
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
