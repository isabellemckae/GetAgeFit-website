import type { Metadata } from "next";
import { Section, Eyebrow } from "@/components/ui/Section";
import { SupplementTeaser } from "@/components/home/SupplementTeaser";
import { pageOpenGraph } from "@/lib/seo";

// PDF homepage redesign (client-directed): replaces the standalone
// /founder page in the navigation. "Theo's Next Chapter: GetAgeFit
// Essentials" (the SupplementTeaser section) is migrated here verbatim
// from /founder — same component, same copy, same popup/submission
// logic — alongside no other existing supplement content, since
// SupplementTeaser.tsx was the only supplement-related content anywhere
// in the codebase (confirmed by a repo-wide search before writing this
// page). Theo's founder introduction/story moved to the homepage instead
// (see src/app/page.tsx), per the PDF; the rest of the old /founder
// page's content (bodybuilding gallery, "Ready When You Are" CTA) was
// removed per instruction, not carried over here.

const SUPPLEMENTS_TITLE = "Supplements | GetAgeFit Essentials";
const SUPPLEMENTS_DESCRIPTION =
  "GetAgeFit Essentials: Theo Thurston's upcoming ageLIFT pre-workout and ageFUEL meal replacement, built specifically for adults 40 and beyond.";

export const metadata: Metadata = {
  title: SUPPLEMENTS_TITLE,
  description: SUPPLEMENTS_DESCRIPTION,
  alternates: { canonical: "/supplements" },
  ...pageOpenGraph({
    title: SUPPLEMENTS_TITLE,
    description: SUPPLEMENTS_DESCRIPTION,
    path: "/supplements",
  }),
};

export default function SupplementsPage() {
  return (
    <>
      <Section tone="sand">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <Eyebrow tone="plum">What&rsquo;s Next</Eyebrow>
          <h1 className="text-3xl md:text-4xl">
            Theo&rsquo;s Next Chapter: GetAgeFit Essentials
          </h1>
        </div>
        <div className="mx-auto max-w-3xl">
          <SupplementTeaser />
        </div>
      </Section>
    </>
  );
}
