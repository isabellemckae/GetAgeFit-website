import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui/Section";
import { PillarCard } from "@/components/content/PillarCard";
import { CTASection } from "@/components/content/CTASection";
import { pillars } from "@/content/pillars";
import { pageOpenGraph } from "@/lib/seo";

const HOW_IT_WORKS_TITLE = "How It Works | The GetAgeFit Process";
const HOW_IT_WORKS_DESCRIPTION =
  "From consultation to your 12-week transformation: see exactly how GetAgeFit's healthy-aging coaching process works for brand-new clients, step by step.";

export const metadata: Metadata = {
  title: HOW_IT_WORKS_TITLE,
  description: HOW_IT_WORKS_DESCRIPTION,
  alternates: { canonical: "/how-it-works" },
  ...pageOpenGraph({
    title: HOW_IT_WORKS_TITLE,
    description: HOW_IT_WORKS_DESCRIPTION,
    path: "/how-it-works",
  }),
};

export default function HowItWorksPage() {
  return (
    <>
      {/* PDF redesign (client-directed): "Delete everything preceding the
          section titled: The Complete Experience. The Complete Experience
          should become the first main content section on this page,
          immediately following the navigation." The cinematic photo hero
          and the 6-step timeline that used to precede this section are
          both removed; this is now the page's first content, so its
          heading is promoted to the page's one <h1> (was <h2>). */}
      <section className="bg-plum-900 py-20 md:py-28">
        <div className="mx-auto max-w-content px-6 md:px-10">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <Eyebrow tone="light">The Complete Experience</Eyebrow>
            <h1 className="text-3xl text-sand-50 md:text-4xl">
              Seven pillars, working as one experience.
            </h1>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((pillar, index) => (
              <PillarCard key={pillar.key} pillar={pillar} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* PDF redesign (client-directed): "Good to Know / Common Questions"
          section removed. Note: the brief's remaining bullets for this
          page ("After Your 12 Weeks", "Ongoing Coaching Formats", "Curious
          About Investment", "Train alongside a friend or spouse") don't
          actually exist on this page — they're real sections, but on
          /programs instead. Flagged in the completion report rather than
          guessed at; /programs is untouched. */}

      <CTASection location="how-it-works-page" />
    </>
  );
}
