import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import { siteConfig, cta } from "@/lib/site-config";
import { pageOpenGraph } from "@/lib/seo";

// PDF homepage redesign — STRICT VISUAL REPLICATION pass (client-directed,
// Dec 2026 — preview only). The first pass used the site's existing
// design system (Section/Button/ResponsiveImage: rounded cards, shadows,
// gradients, generous padding) and the result read as a different,
// generic website rather than a recreation of the PDF. This pass is a
// from-scratch rebuild, homepage-only, deliberately NOT using those
// shared components — colors, spacing, button shape, image treatment
// and section widths below are all homepage-specific and were measured
// directly off a rendered image of the PDF (pixel color sampling +
// visual inspection), not estimated from its extracted text or from this
// site's own design tokens. See the color constants below for the exact
// sampled hex values and where each was measured.
//
// Two deliberate, instructed exceptions to "match the PDF exactly":
// (1) every consultation button reads "Schedule your complimentary
// consultation" (not the PDF's own button wording) and is solid dark
// purple; (2) all type is Helvetica Neue — the PDF's bold display
// headlines appear to use a heavier/more condensed face than regular
// Helvetica Bold, but per the explicit "no decorative/script/serif
// fonts" instruction this is built with Helvetica Neue Black/Bold at
// tight tracking instead of trying to match that face. Both flagged
// again in the completion report.
//
// One content correction from the first pass: "Your next chapter can be
// your strongest." was in the PDF's extracted text but does NOT appear
// anywhere in the rendered image (confirmed by cropping the exact
// boundary between the hero photo and the "Build muscle..." paragraph —
// nothing sits between them). Removed accordingly; this build follows
// the rendered image over the earlier text extraction wherever the two
// disagree, per instruction.

const HOME_TITLE = "Personal Training for Adults 40+ in Georgetown, TX";
const HOME_DESCRIPTION =
  "Get Age Fit's 12-week transformation experience is healthy-aging personal training for brand-new clients 40 to 80+, built around strength, independence, and confidence for the years ahead.";

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  alternates: { canonical: "/" },
  ...pageOpenGraph({ title: HOME_TITLE, description: HOME_DESCRIPTION, path: "/" }),
};

// Sampled directly from a 300 DPI render of the PDF (coordinates noted
// for each). Not this site's existing sage/plum/ink tokens — those read
// warmer/softer than the PDF's flatter, more saturated palette.
const PDF = {
  darkGreen: "#253728", // dark-green section backgrounds (how-it-works, consultation, closing)
  pureGreen: "#1c4610", // "MORE LIFE IN EVERY YEAR." accent text
  purple: "#871a8f", // every scheduling button
  lightGray: "#d3d2d2", // reviews + "Have Questions?" section backgrounds
  photoGray: "#bdbcbc", // placeholder photo swatches
  badgeGreen: "#709b2b", // hero service-badge green
  badgePurple: "#4e3c6c", // hero service-badge purple (distinct from the button purple)
  gold: "#c28209", // review stars
};

const PRIMARY_CTA_LABEL = cta.primary.label;

// Flat, solid, no-gradient/no-shadow button — deliberately NOT the
// shared Button.tsx (which is gradient + glow-shadow, correct for the
// rest of the site but wrong for this literal PDF recreation, which
// shows plain rounded-rectangle buttons).
function PdfButton({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`inline-block rounded-lg px-8 py-4 text-center font-bold text-white ${className}`}
      style={{ backgroundColor: PDF.purple }}
    >
      {children}
    </a>
  );
}

function ServiceBadge({
  label,
  color,
  icon,
}: {
  label: string;
  color: string;
  icon: ReactNode;
}) {
  return (
    <div
      className="flex flex-1 items-center justify-between gap-2 px-3 py-2.5 sm:px-4 sm:py-3"
      style={{ backgroundColor: color }}
    >
      <p className="text-[0.65rem] font-black uppercase leading-tight text-white sm:text-xs">
        {label}
      </p>
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-white sm:h-7 sm:w-7">
        {icon}
      </span>
    </div>
  );
}

function GoldStar() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill={PDF.gold} aria-hidden="true">
      <path d="M12 2.5l2.9 6.2 6.8.8-5 4.7 1.3 6.8-6-3.4-6 3.4 1.3-6.8-5-4.7 6.8-.8z" />
    </svg>
  );
}

// Positions measured directly (as % of the cluster's own bounding box)
// off the client-supplied reference screenshot of the intended
// composition: main photo un-rotated and roughly centered, three smaller
// photos overlapping at the top-right, bottom-left, and bottom-right
// corners, each rotated. Photos themselves are the four new headshots
// supplied directly for this section (public/images/trainers/homepage/),
// not the existing full-body Trainers-page photos.
const trainerPhotos = [
  {
    slug: "jim-zach",
    alt: "Jim Zach, GetAgeFit personal trainer",
    style: { left: "19%", top: "15%", width: "47%", height: "70%", zIndex: 10 },
  },
  {
    slug: "chip-collerain",
    alt: "Chip Collerain, GetAgeFit personal trainer",
    style: {
      left: "60%",
      top: "0%",
      width: "40%",
      height: "54%",
      transform: "rotate(22deg)",
      zIndex: 20,
    },
  },
  {
    slug: "isa-lozano",
    alt: "Isa Lozano, GetAgeFit personal trainer",
    style: {
      left: "0%",
      top: "56%",
      width: "27%",
      height: "44%",
      transform: "rotate(-16deg)",
      zIndex: 20,
    },
  },
  {
    slug: "maria-arellano",
    alt: "Maria Arellano, GetAgeFit personal trainer",
    style: {
      left: "70%",
      top: "59%",
      width: "30%",
      height: "41%",
      transform: "rotate(-4deg)",
      zIndex: 20,
    },
  },
];

export default function HomePage() {
  return (
    // Homepage-specific narrow column: the PDF's own page is 612pt wide
    // (≈816px at 96dpi). Keeping the whole homepage at roughly that
    // width, centered, instead of stretching to a typical wide desktop
    // container, is what keeps the proportions/density matching the
    // reference instead of reading as a generic wide modern homepage.
    <div className="mx-auto max-w-[820px] bg-white">
      {/* SECTION 1 — HERO */}
      <div className="px-6 pb-8 pt-10 text-center sm:px-10">
        <h1 className="mb-1 text-[2.1rem] font-black uppercase leading-[1.05] tracking-tight text-ink-900 sm:text-5xl">
          Stronger at Every Age.
        </h1>
        <p
          className="mb-4 text-2xl font-black uppercase leading-tight sm:text-4xl"
          style={{ color: PDF.pureGreen }}
        >
          More Life in Every Year.
        </p>
        <p className="text-sm font-bold uppercase tracking-wide text-ink-900 sm:text-base">
          Personalized Transformations for Adults 40-85+
        </p>
      </div>

      <div className="relative">
        <Image
          src="/images/training/hero-strength-duo.webp"
          alt="Get Age Fit clients training with their personal trainer"
          width={1600}
          height={840}
          sizes="820px"
          className="h-auto w-full object-cover"
          style={{ aspectRatio: "16/9" }}
        />
        <div className="absolute inset-x-0 bottom-0 flex">
          <ServiceBadge
            label={"Age-Specific\nPersonal Training"}
            color={PDF.badgeGreen}
            icon={
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={PDF.badgeGreen} strokeWidth="2.5">
                <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round" />
              </svg>
            }
          />
          <ServiceBadge
            label={"Tailored\nNutrition Plans"}
            color={PDF.badgePurple}
            icon={
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={PDF.badgePurple} strokeWidth="2">
                <circle cx="12" cy="12" r="8" />
                <path d="M12 8v4l3 2" strokeLinecap="round" />
              </svg>
            }
          />
          <ServiceBadge
            label={"Customized\nCardio Strategy"}
            color={PDF.badgeGreen}
            icon={
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={PDF.badgeGreen} strokeWidth="2.5">
                <path d="M3 12h4l2-6 4 12 2-6h6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            }
          />
        </div>
      </div>

      <div className="px-6 py-8 text-center sm:px-10">
        <p className="mx-auto mb-7 max-w-[32rem] text-base leading-relaxed text-ink-800 sm:text-lg">
          Build muscle while increasing your strength, balance and energy.
          Enjoy a healthier, more capable and active life.
        </p>
        <PdfButton href={cta.primary.href}>{PRIMARY_CTA_LABEL}</PdfButton>
      </div>

      {/* SECTION 2 — ARE YOU NOTICING CHANGES (dark green box) */}
      <div className="px-6 sm:px-10">
        <div className="px-6 py-10 text-center sm:px-10" style={{ backgroundColor: PDF.darkGreen }}>
          <h2 className="mb-6 text-xl font-black text-white sm:text-2xl">
            Are you noticing changes in your body?
          </h2>
          <p className="mb-6 text-base font-bold leading-relaxed text-white sm:text-lg">
            Gaining or losing weight? Declining muscle and strength? Balance
            becoming more of an issue? Concerned about bone density? Not as
            energetic or capable as you would like?
          </p>
          <p className="text-base font-bold leading-relaxed text-white sm:text-lg">
            You don&rsquo;t have to accept these changes
            <br />
            as an inevitable part of getting older!
          </p>
        </div>
      </div>

      {/* Intro text sits above BOTH columns of the Theo section below it. */}
      <div className="px-6 pb-8 pt-8 text-center sm:px-10">
        <p className="text-base font-bold leading-relaxed text-ink-900 sm:text-lg">
          There&rsquo;s a proven way to improve your
          <br className="hidden sm:block" /> health and fitness, and
          it&rsquo;s all been incorporated into our
          <br className="hidden sm:block" /> Get Age Fit customized
          training programs developed by
          <br className="hidden sm:block" /> owner and founder Theo
          Thurston
        </p>
      </div>

      {/* SECTION 3 — THEO'S INTRODUCTION (two columns, no card/shadow) */}
      <div className="px-6 pb-10 sm:px-10">
        <div className="grid gap-6 sm:grid-cols-[0.8fr_1.2fr] sm:gap-8">
          <div>
            <div className="border border-ink-900 p-1">
              <Image
                src="/images/founder/theo-thurston.webp"
                alt="Theo Thurston, Owner and Founder of Get Age Fit"
                width={600}
                height={600}
                sizes="300px"
                className="h-auto w-full object-cover"
              />
            </div>
            <p className="mt-3 text-center text-sm font-bold text-ink-900 sm:text-left">
              Theo Thurston, Owner and Founder
              <br />
              <span className="font-normal text-ink-500">
                25+ years experience, age 73
              </span>
            </p>
          </div>
          <div>
            <p className="text-[0.95rem] italic leading-relaxed text-ink-800 sm:text-base">
              &ldquo;I opened the first Get Age Fit Transformation Studio
              over ten years ago with two goals in mind...
            </p>
            <p className="mt-4 text-[0.95rem] italic leading-relaxed text-ink-800 sm:text-base">
              First, to honor and celebrate people who over the course of
              their lives have accomplished so much &ndash; through family,
              marriage, raising children, education, careers, and
              countless other worthy endeavors.
            </p>
            <p className="mt-4 text-[0.95rem] italic leading-relaxed text-ink-800 sm:text-base">
              Second, to create a place where individuals and couples over
              age 40 could experience personalized training in a clean,
              comfortable and refined environment.
            </p>
            <p className="mt-4 text-[0.95rem] italic leading-relaxed text-ink-800 sm:text-base">
              When you come up the elevator or stairs you enter a
              beautiful studio without the usual crowds and blaring music,
              but rather great people training amidst sounds of laughter
              and good conversation with their trainers.
            </p>
            <p className="mt-4 text-[0.95rem] italic leading-relaxed text-ink-800 sm:text-base">
              And, each session concludes with relaxing at our smoothie
              bar for a complementary protein drink while enjoying the
              company of newly found friends!&rdquo;
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 4 — HOW DOES GET AGE FIT WORK (dark green, full bleed within column) */}
      <div className="px-6 py-10 text-center sm:px-10" style={{ backgroundColor: PDF.darkGreen }}>
        <h2 className="mb-6 text-xl font-black text-white sm:text-2xl">
          How does Get Age Fit work?
        </h2>
        <p className="mb-5 text-base font-bold leading-relaxed text-white sm:text-lg">
          Unlike conventional gyms, Get Age Fit specializes in expert-led
          coaching with pre-set appointments, always under the care of
          your personal trainer.
        </p>
        <p className="mb-5 text-base font-bold leading-relaxed text-white sm:text-lg">
          No wandering around trying to figure it out on your own. Your
          workouts are planned specifically for you. Your trainer guides
          you through every detail of every session, listens to your
          feedback, monitors your progress and adjusts your program as
          your body adapts and gets stronger.
        </p>
        <p className="mb-6 text-base font-bold leading-relaxed text-white sm:text-lg">
          You have pre-set appointments. You can go on vacation and your
          missed sessions just roll over, ready for you when you return.
        </p>
        <p className="text-lg font-black text-white sm:text-xl">
          You&rsquo;re not here for us. We&rsquo;re here for you.
        </p>
      </div>

      {/* SECTION 5 — GOOGLE REVIEWS + MEMBERS (light gray) */}
      <div className="px-6 py-10 text-center sm:px-10" style={{ backgroundColor: PDF.lightGray }}>
        <h2 className="mb-4 text-xl font-black text-ink-900 sm:text-2xl">
          Explore over 150 five-star Google reviews
        </h2>
        <div className="mb-4 flex justify-center gap-1">
          <GoldStar />
          <GoldStar />
          <GoldStar />
          <GoldStar />
          <GoldStar />
        </div>
        <p className="mb-1 text-base font-bold text-ink-900 sm:text-lg">
          Browse through real client experiences
        </p>
        {siteConfig.social.googleReviews ? (
          <a
            href={siteConfig.social.googleReviews}
            target="_blank"
            rel="noopener noreferrer"
            className="text-base font-black uppercase text-ink-900 underline sm:text-lg"
          >
            Click Here
          </a>
        ) : (
          <span className="text-base font-black uppercase text-ink-900/50 underline sm:text-lg">
            Click Here
          </span>
        )}

        <div className="my-8 grid grid-cols-4 gap-px sm:grid-cols-7">
          {Array.from({ length: 21 }).map((_, i) => (
            <div
              key={i}
              className="aspect-square"
              style={{ backgroundColor: PDF.photoGray }}
            />
          ))}
        </div>

        <p className="mb-1 text-base font-bold text-ink-900 sm:text-lg">
          Say hello to a few of our awesome members.
        </p>
        <p className="mb-8 text-base font-bold text-ink-900 sm:text-lg">
          Over 270 individuals currently enjoy their training at Get Age
          Fit.
        </p>
        <PdfButton href={cta.primary.href}>{PRIMARY_CTA_LABEL}</PdfButton>
      </div>

      {/* SECTION 6 — OUR PEOPLE MAKE THE DIFFERENCE */}
      <div className="px-6 py-12 sm:px-10">
        <div className="grid gap-10 sm:grid-cols-[1fr_1.3fr] sm:items-start">
          <h2 className="text-3xl font-black leading-[1.05] text-ink-900 sm:text-4xl">
            Our People Make The Difference.
          </h2>
          <div
            className="relative mx-auto w-full max-w-[380px]"
            style={{ aspectRatio: "695/560" }}
          >
            {trainerPhotos.map((t) => (
              <div
                key={t.slug}
                className="absolute border border-ink-900 bg-white"
                style={t.style}
              >
                <Image
                  src={`/images/trainers/homepage/${t.slug}.webp`}
                  alt={t.alt}
                  width={500}
                  height={500}
                  sizes="250px"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 text-center">
          <p className="mb-1 text-base font-bold text-ink-900 sm:text-lg">
            Introducing our incredible team of professional trainers..
          </p>
          <a href="/trainers" className="text-base font-black uppercase text-ink-900 underline sm:text-lg">
            Click Here for Pics and Bios
          </a>
        </div>
      </div>

      {/* SECTION 7 — HOW IT WORKS / HAVE QUESTIONS (light gray) */}
      <div className="px-6 py-10 sm:px-10" style={{ backgroundColor: PDF.lightGray }}>
        <p className="mb-2 text-sm font-black uppercase text-ink-900">
          How It Works
        </p>
        <div className="grid gap-4 sm:grid-cols-[0.9fr_1.6fr] sm:items-start">
          <p
            className="text-[7rem] font-black leading-none text-white sm:text-[9rem]"
            style={{ WebkitTextStroke: "2px #1c1f1a" }}
          >
            Q
          </p>
          <div>
            <h2 className="mb-4 text-xl font-black text-ink-900 sm:text-2xl">
              Have Questions?
            </h2>
            <p className="mb-6 text-[0.95rem] font-bold leading-relaxed text-ink-900 sm:text-base">
              I have coached over 35,000 training sessions and sat down
              with literally thousands of great people to learn about
              their health history and personal concerns, and to explain
              how our Get Age Fit training system is adjusted to each
              one&rsquo;s age, ability and goals.
              <br />
              Many questions I receive are similar, so I have answered 16
              of the most commonly asked questions here. (CLICK BOX,
              BELOW)
            </p>
            <a
              href="/faq"
              className="inline-block border border-ink-900 bg-white px-6 py-4 text-base font-bold text-ink-900"
            >
              Answers to Commonly Asked Questions
            </a>
          </div>
        </div>
      </div>

      {/* SECTION 8 — FULL CONSULTATION SECTION (dark green) */}
      <div className="px-6 py-10 text-center sm:px-10" style={{ backgroundColor: PDF.darkGreen }}>
        <h2 className="mb-6 text-xl font-black uppercase leading-tight text-white sm:text-2xl">
          No-Hassle Complementary Consultation
          <br />
          with Theo Thurston
        </h2>
        <div className="text-left">
          <p className="mb-4 text-[0.95rem] font-bold leading-relaxed text-white sm:text-base">
            Whether you want to regain strength, improve your energy, feel
            more confident, or simply stay active without slowing down as
            you age, I would love share with you what is already working
            for over 270 Get Age Fit clients!
          </p>
          <p className="mb-4 text-[0.95rem] font-bold leading-relaxed text-white sm:text-base">
            We start with a complementary sit-down consultation where
            we&rsquo;ll go through the entire training, nutrition and
            cardio plan, and your health history and any limitations you
            may have... this is a 45-60 minute comprehensive overview but
            does not include any hands-on training. (I recommend couples
            who are considering training together BOTH attend this
            meeting.)
          </p>
          <p className="mb-4 text-[0.95rem] font-bold leading-relaxed text-white sm:text-base">
            Next, with your approval, we&rsquo;ll schedule a 45-minute
            personal training session with me for an upcoming day when you
            can experience hands-on the training techniques we discussed
            in our initial sit down consultation. After your training
            session you&rsquo;ll enjoy sipping on a delicious protein
            drink while I explain all of the training options, how you
            select your trainer, and answer any further questions you may
            have.
          </p>
          <p className="mb-6 text-[0.95rem] font-bold leading-relaxed text-white sm:text-base">
            NO pressure, NO obligation.. just a warm welcome and a fun and
            informative experience! I&rsquo;m looking forward to meeting
            you and sharing how the Get Age Fit experience works for
            individuals and couples age 40-85+.
          </p>
        </div>
        <p className="mb-6 text-lg font-bold text-white">Theo Thurston</p>
        <PdfButton href={cta.primary.href}>{PRIMARY_CTA_LABEL}</PdfButton>
      </div>

      {/* SECTION 9 — CLOSING BUILDING PHOTO + BRANDING. No building
          exterior photo exists in this repo (confirmed, flagged in the
          completion report) — flat gray swatch, no gradient/icon, matching
          the PDF's own placeholder treatment for missing imagery rather
          than the site's usual decorative placeholder. */}
      <div
        className="flex aspect-[4/3] items-center justify-center sm:aspect-[16/10]"
        style={{ backgroundColor: PDF.photoGray }}
      >
        <p className="text-xs font-bold uppercase tracking-wide text-ink-900/50">
          Building photo
        </p>
      </div>
      <div className="flex items-center justify-center py-6" style={{ backgroundColor: PDF.purple }}>
        <Image
          src="/images/brand/getagefit-logo-light.png"
          alt="Get Age Fit"
          width={630}
          height={81}
          className="h-10 w-auto sm:h-12"
        />
      </div>
      <div className="h-16" style={{ backgroundColor: PDF.darkGreen }} />

      {/* FOOTER — rendered globally by src/app/layout.tsx, not here. */}
    </div>
  );
}
