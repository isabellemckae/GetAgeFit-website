import { Button } from "@/components/ui/Button";
import { cta } from "@/lib/site-config";

export function CTASection({
  eyebrow = "Ready when you are",
  heading = "Let's find out if GetAgeFit is the right fit.",
  body = "A short conversation is all it takes to understand your goals, your history, and whether our coaching model is right for you.",
  location = "cta-section",
}: {
  eyebrow?: string;
  heading?: string;
  body?: string;
  location?: string;
}) {
  return (
    <section className="bg-mesh-dark py-20 md:py-28">
      <div className="blob -left-24 top-0 h-72 w-72 bg-sage-500/25" />
      <div className="blob -right-16 bottom-0 h-80 w-80 bg-plum-400/20" />
      <div className="relative mx-auto max-w-content px-6 md:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-sage-300">
            {eyebrow}
          </p>
          <h2 className="mb-5 text-3xl text-sand-50 md:text-4xl">{heading}</h2>
          <p className="mb-9 text-lg leading-relaxed text-sand-200/90">{body}</p>
          <div className="flex items-center justify-center">
            {/* PDF redesign (client-directed): was `variant="light"` (a
                cream pill, deliberately contrasted against this section's
                dark background) — changed to the default dark-purple
                `primary` variant per the global "every consultation
                button must be dark purple" instruction. Flagged for
                visual review: a dark-purple button on this section's
                dark-mesh background has less separation from the page
                than the previous light button did; the `shadow-glow-plum`
                glow is relied on to keep it visible. */}
            <Button
              href={cta.primary.href}
              size="lg"
              trackCta={cta.primary.label}
              trackLocation={location}
            >
              {cta.primary.label}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
