import type { Metadata } from "next";
import { Section, Eyebrow } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { siteConfig, cta } from "@/lib/site-config";
import { pageOpenGraph } from "@/lib/seo";

// PDF homepage redesign (client-directed, Dec 2026 — preview only, not
// yet approved/published). Replaces the previous homepage entirely,
// section-for-section, to match HOME-PAGE-REDESIGN.pdf as closely as
// this component system allows. Text below is the PDF's own wording,
// unedited except: (1) every consultation/session CTA uses the globally
// mandated label "Schedule your complimentary consultation" in place of
// the PDF's own "Schedule Your Complementary Consultation" (that
// substitution is itself a direct, explicit instruction, overriding the
// PDF's wording on this one point only); (2) informational buttons
// ("CLICK HERE", "CLICK HERE FOR PICS AND BIOS", "Answers to Commonly
// Asked Questions") keep their PDF wording exactly, per instruction.
//
// Real existing photo assets are reused wherever one exists (hero,
// founder, trainer composition — see each section's own comment for
// which file and why). Where the PDF shows a photo this repo has no
// matching asset for (member/client photos in the reviews section, the
// closing building exterior), the existing on-brand placeholder
// component is used instead and flagged in the completion report — no
// stock or AI-generated image is substituted.

const HOME_TITLE = "Personal Training for Adults 40+ in Georgetown, TX";
const HOME_DESCRIPTION =
  "Get Age Fit's 12-week transformation experience is healthy-aging personal training for brand-new clients 40 to 80+, built around strength, independence, and confidence for the years ahead.";

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  alternates: { canonical: "/" },
  ...pageOpenGraph({ title: HOME_TITLE, description: HOME_DESCRIPTION, path: "/" }),
};

const PRIMARY_CTA_LABEL = cta.primary.label;

const serviceCategories = [
  { label: "Age-Specific\nPersonal Training" },
  { label: "Tailored\nNutrition Plans" },
  { label: "Customized\nCardio Strategy" },
];

function ServiceBadge({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div
      className={`rounded-lg border border-sand-50/30 bg-ink-900/80 px-3 py-2 text-center shadow-card backdrop-blur-sm ${className}`}
    >
      <p className="whitespace-pre-line text-[0.65rem] font-bold uppercase leading-tight tracking-wide text-sand-50 sm:text-xs">
        {label}
      </p>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      {/* 1–2. HERO: headline, subheadline, hero image with 3 service
          category badges overlaid. Hero photo reuses the existing
          "Laura and James" asset (trainer + clients celebrating strength
          gains) — a real, existing, on-theme photo rather than a
          placeholder or stock substitute, since no PDF-specific hero shot
          exists in this repo. */}
      <Section tone="white">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="mb-2 text-4xl leading-tight md:text-5xl">
            Stronger at Every Age.
          </h1>
          <p className="mb-4 text-2xl font-bold text-sage-600 md:text-3xl">
            More Life in Every Year.
          </p>
          <Eyebrow tone="sage">
            Personalized Transformations for Adults 40-85+
          </Eyebrow>
        </div>

        <div className="relative mx-auto mt-10 max-w-3xl">
          <ResponsiveImage
            src="/images/training/hero-strength-duo.webp"
            alt="Get Age Fit clients training with their personal trainer"
            placeholderLabel="Hero photo"
            aspect="aspect-[16/10]"
            imageClassName="object-[85%_center]"
            className="shadow-soft"
          />
          <div className="absolute left-3 top-3 flex gap-2 sm:left-6 sm:top-6 sm:gap-3">
            {serviceCategories.map((s) => (
              <ServiceBadge key={s.label} label={s.label} className="w-24 sm:w-32" />
            ))}
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-2xl text-center">
          <h2 className="mb-4 text-2xl md:text-3xl">
            Your next chapter can be your strongest.
          </h2>
          <p className="mb-8 text-lg leading-relaxed text-ink-700">
            Build muscle while increasing your strength, balance and
            energy. Enjoy a healthier, more capable and active life.
          </p>
          <Button
            href={cta.primary.href}
            size="lg"
            trackCta={PRIMARY_CTA_LABEL}
            trackLocation="homepage-hero"
          >
            {PRIMARY_CTA_LABEL}
          </Button>
        </div>
      </Section>

      {/* 5–7. AGE-RELATED CHANGES + PROGRAM INTRO + FOUNDER QUOTE.
          Light-gray section per the PDF (distinct from the white hero
          above and the white reviews section below), flowing directly
          into Theo's short origin-story quote with his existing portrait
          — matches the PDF's own single continuous section. */}
      <section className="bg-ink-50 py-20 md:py-28">
        <div className="mx-auto max-w-content px-6 md:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-6 text-3xl md:text-4xl">
              Are you noticing changes in your body?
            </h2>
            <p className="mb-6 text-xl font-medium leading-relaxed text-ink-800">
              Gaining or losing weight? Declining muscle and strength?
              Balance becoming more of an issue? Concerned about bone
              density? Not as energetic or capable as you would like?
            </p>
            <p className="mb-3 text-lg leading-relaxed text-ink-700">
              You don&rsquo;t have to accept these changes as an inevitable
              part of getting older!
            </p>
            <p className="text-lg leading-relaxed text-ink-700">
              There&rsquo;s a proven way to improve your health and
              fitness, and it&rsquo;s all been incorporated into our Get
              Age Fit customized training programs developed by owner and
              founder Theo Thurston.
            </p>
          </div>

          <div className="mx-auto mt-14 grid max-w-3xl items-center gap-8 rounded-xl2 bg-white p-8 shadow-card sm:grid-cols-[auto_1fr] sm:p-10">
            <ResponsiveImage
              src="/images/founder/theo-thurston.webp"
              alt="Theo Thurston, Owner and Founder of Get Age Fit"
              placeholderLabel="Theo Thurston portrait"
              aspect="aspect-[4/5]"
              imageClassName="object-top"
              className="mx-auto w-32 shadow-soft sm:w-40"
            />
            <div>
              <p className="mb-4 text-base italic leading-relaxed text-ink-700 sm:text-lg">
                &ldquo;I opened the first Get Age Fit Transformation Studio
                over ten years ago with two goals in mind...
              </p>
              <p className="mb-4 text-base italic leading-relaxed text-ink-700 sm:text-lg">
                First, to honor and celebrate people who over the course of
                their lives have accomplished so much &ndash; through
                family, marriage, raising children, education, careers, and
                countless other worthy endeavors.
              </p>
              <p className="mb-4 text-base italic leading-relaxed text-ink-700 sm:text-lg">
                Second, to create a place where individuals and couples
                over age 40 could experience personalized training in a
                clean, comfortable and refined environment.
              </p>
              <p className="mb-4 text-base italic leading-relaxed text-ink-700 sm:text-lg">
                When you come up the elevator or stairs you enter a
                beautiful studio without the usual crowds and blaring
                music, but rather great people training amidst sounds of
                laughter and good conversation with their trainers.
              </p>
              <p className="mb-6 text-base italic leading-relaxed text-ink-700 sm:text-lg">
                And, each session concludes with relaxing at our smoothie
                bar for a complementary protein drink while enjoying the
                company of newly found friends!&rdquo;
              </p>
              <p className="font-semibold text-ink-900">
                Theo Thurston, Owner and Founder
              </p>
              <p className="text-sm text-ink-500">
                25+ years experience, age 73
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. HOW DOES GET AGE FIT WORK — dark green per the PDF. */}
      <section className="bg-sage-950 py-20 md:py-28">
        <div className="mx-auto max-w-2xl px-6 text-center md:px-10">
          <h2 className="mb-8 text-3xl text-sand-50 md:text-4xl">
            How does Get Age Fit work?
          </h2>
          <div className="space-y-5 text-lg leading-relaxed text-sand-200/90">
            <p>
              Unlike conventional gyms, Get Age Fit specializes in
              expert-led coaching with pre-set appointments, always under
              the care of your personal trainer.
            </p>
            <p>
              No wandering around trying to figure it out on your own. Your
              workouts are planned specifically for you. Your trainer
              guides you through every detail of every session, listens to
              your feedback, monitors your progress and adjusts your
              program as your body adapts and gets stronger.
            </p>
            <p>
              You have pre-set appointments. You can go on vacation and
              your missed sessions just roll over, ready for you when you
              return.
            </p>
          </div>
          <p className="mt-6 text-xl font-bold text-sand-50">
            You&rsquo;re not here for us. We&rsquo;re here for you.
          </p>
        </div>
      </section>

      {/* 9–11. GOOGLE REVIEWS + MEMBERS + CTA. Member photos are not an
          asset that exists in this repo for this specific slot (these are
          meant to be generic "say hello" member snapshots, distinct from
          the named client testimonials elsewhere on the site), so the
          existing on-brand placeholder is used and flagged for real
          photos. */}
      <Section tone="white">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-3 text-3xl md:text-4xl">
            Explore over 150 five-star Google reviews
          </h2>
          <p className="mb-2 text-2xl text-sage-600" aria-hidden="true">
            ★★★★★
          </p>
          <p className="mb-2 text-lg text-ink-700">
            Browse through real client experiences
          </p>
          {siteConfig.social.googleReviews ? (
            <a
              href={siteConfig.social.googleReviews}
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg font-bold uppercase tracking-wide text-sage-700 underline decoration-2 underline-offset-4 hover:text-sage-900"
            >
              Click Here
            </a>
          ) : (
            <span
              className="text-lg font-bold uppercase tracking-wide text-sage-700/50 underline decoration-2 underline-offset-4"
              title="Google reviews URL not yet configured"
              aria-disabled="true"
            >
              Click Here
            </span>
          )}
        </div>

        <div className="mx-auto mt-12 grid max-w-2xl grid-cols-3 gap-4 sm:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <ResponsiveImage
              key={i}
              alt="A Get Age Fit member"
              placeholderLabel="Member photo"
              aspect="aspect-square"
              className="!rounded-full"
            />
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-xl text-center text-lg leading-relaxed text-ink-700">
          Say hello to a few of our awesome members.
          <br />
          Over 270 individuals currently enjoy their training at Get Age
          Fit.
        </p>

        <div className="mt-10 text-center">
          <Button
            href={cta.primary.href}
            size="lg"
            trackCta={PRIMARY_CTA_LABEL}
            trackLocation="homepage-reviews"
          >
            {PRIMARY_CTA_LABEL}
          </Button>
        </div>
      </Section>

      {/* 12–13. OUR PEOPLE MAKE THE DIFFERENCE — Jim large/main, with
          Chip, Maria, and Isa as three surrounding overlapping photos, per
          direct instruction. All four reuse their real, existing trainer
          photos from src/content/trainers.ts / the Trainers page (the
          same files already reused decoratively elsewhere on the site,
          e.g. the previous homepage's own trainer-photo composition) —
          not stock or AI-generated images, and the Trainers page itself
          is untouched. */}
      <Section tone="sand">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="relative mx-auto w-full max-w-md">
            <ResponsiveImage
              src="/images/trainers/jim-zach.webp"
              alt="Jim Zach, GetAgeFit personal trainer"
              placeholderLabel="Jim Zach photo"
              aspect="aspect-[4/5]"
              className="shadow-soft"
            />
            <div className="absolute -top-8 -right-8 w-2/5 rotate-6 overflow-hidden rounded-xl2 border-4 border-sand-50 shadow-soft">
              <ResponsiveImage
                src="/images/trainers/chip-collerain.webp"
                alt="Chip Collerain, GetAgeFit personal trainer"
                placeholderLabel="Chip photo"
                aspect="aspect-[4/5]"
              />
            </div>
            <div className="absolute -top-8 -left-8 w-1/3 -rotate-6 overflow-hidden rounded-xl2 border-4 border-sand-50 shadow-soft">
              <ResponsiveImage
                src="/images/trainers/isa-lozano.webp"
                alt="Isa Lozano, GetAgeFit personal trainer"
                placeholderLabel="Isa photo"
                aspect="aspect-[4/5]"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 w-2/5 -rotate-6 overflow-hidden rounded-xl2 border-4 border-sand-50 shadow-soft">
              <ResponsiveImage
                src="/images/trainers/maria-arellano.webp"
                alt="Maria Arellano, GetAgeFit personal trainer"
                placeholderLabel="Maria photo"
                aspect="aspect-[4/5]"
              />
            </div>
          </div>
          <div className="text-center lg:text-left">
            <h2 className="mb-6 text-3xl md:text-4xl">
              Our People Make The Difference.
            </h2>
            <p className="mb-8 text-lg leading-relaxed text-ink-700">
              Introducing our incredible team of professional trainers.
            </p>
            <a
              href="/trainers"
              className="text-lg font-bold uppercase tracking-wide text-sage-700 underline decoration-2 underline-offset-4 hover:text-sage-900"
            >
              Click Here for Pics and Bios
            </a>
          </div>
        </div>
      </Section>

      {/* 14–15. HOW IT WORKS / HAVE QUESTIONS — dark green per the PDF,
          matching the "How does it work" section's tone above. */}
      <section className="bg-sage-950 py-20 md:py-28">
        <div className="mx-auto max-w-2xl px-6 text-center md:px-10">
          <Eyebrow tone="light">How It Works</Eyebrow>
          <p className="mb-2 text-6xl font-bold text-sand-50">Q</p>
          <h2 className="mb-6 text-3xl text-sand-50 md:text-4xl">
            Have Questions?
          </h2>
          <p className="mb-8 text-lg leading-relaxed text-sand-200/90">
            I have coached over 35,000 training sessions and sat down with
            literally thousands of great people to learn about their
            health history and personal concerns, and to explain how our
            Get Age Fit training system is adjusted to each one&rsquo;s
            age, ability and goals.
          </p>
          <p className="mb-8 text-lg leading-relaxed text-sand-200/90">
            Many questions I receive are similar, so I have answered 16 of
            the most commonly asked questions here.
          </p>
          <a
            href="/faq"
            className="text-lg font-bold uppercase tracking-wide text-sand-50 underline decoration-2 underline-offset-4 hover:text-sage-200"
          >
            Answers to Commonly Asked Questions
          </a>
        </div>
      </section>

      {/* 16–17. FULL CONSULTATION SECTION — dark purple per the PDF.
          "Signature" is rendered as Theo's plain typed name (Helvetica
          Neue, same as the rest of the page) rather than a stylized or
          cursive signature mark, per the global instruction removing all
          decorative/cursive fonts sitewide — flagged in the completion
          report in case an actual signature image was intended. */}
      <section className="bg-plum-900 py-20 md:py-28">
        <div className="mx-auto max-w-2xl px-6 text-center md:px-10">
          <h2 className="mb-8 text-2xl text-sand-50 md:text-3xl">
            No-Hassle Complementary Consultation with Theo Thurston
          </h2>
          <div className="space-y-5 text-left text-lg leading-relaxed text-plum-100">
            <p>
              Whether you want to regain strength, improve your energy,
              feel more confident, or simply stay active without slowing
              down as you age, I would love share with you what is already
              working for over 270 Get Age Fit clients!
            </p>
            <p>
              We start with a complementary sit-down consultation where
              we&rsquo;ll go through the entire training, nutrition and
              cardio plan, and your health history and any limitations you
              may have... this is a 45-60 minute comprehensive overview but
              does not include any hands-on training. (I recommend couples
              who are considering training together BOTH attend this
              meeting.)
            </p>
            <p>
              Next, with your approval, we&rsquo;ll schedule a 45-minute
              personal training session with me for an upcoming day when
              you can experience hands-on the training techniques we
              discussed in our initial sit down consultation. After your
              training session you&rsquo;ll enjoy sipping on a delicious
              protein drink while I explain all of the training options,
              how you select your trainer, and answer any further
              questions you may have.
            </p>
            <p>
              NO pressure, NO obligation.. just a warm welcome and a fun
              and informative experience! I&rsquo;m looking forward to
              meeting you and sharing how the Get Age Fit experience works
              for individuals and couples age 40-85+.
            </p>
          </div>
          <p className="mb-8 mt-6 text-xl font-bold text-sand-50">
            Theo Thurston
          </p>
          {/* Dark-purple `primary` variant per the global button-color
              instruction, same as every other consultation button on the
              site — flagged in the completion report alongside
              CTASection.tsx's same button: a dark-purple button on this
              section's own dark-purple background relies on
              `shadow-glow-plum` for separation rather than a color
              contrast, worth a visual check. */}
          <Button
            href={cta.primary.href}
            size="lg"
            trackCta={PRIMARY_CTA_LABEL}
            trackLocation="homepage-consultation"
          >
            {PRIMARY_CTA_LABEL}
          </Button>
        </div>
      </section>

      {/* 18. CLOSING BUILDING PHOTOGRAPH + BRANDING — dark green band
          matching the Footer's own background exactly, so this flows
          into the footer immediately below with no visible seam. No
          building/exterior photo asset exists in this repo, so the
          existing on-brand placeholder is used and flagged for the real
          photo. */}
      <div className="bg-mesh-dark py-16">
        <div className="mx-auto max-w-2xl px-6 text-center md:px-10">
          <ResponsiveImage
            alt="The Get Age Fit studio building"
            placeholderLabel="Building photo"
            aspect="aspect-[16/9]"
            className="mb-8 shadow-soft"
          />
          <p className="text-2xl font-bold tracking-wide text-sand-50">
            <span className="text-sage-400">GET</span>AGE
            <span className="text-sage-400">FIT</span>
          </p>
        </div>
      </div>

      {/* 19. FOOTER — rendered globally by src/app/layout.tsx, not here. */}
    </>
  );
}
