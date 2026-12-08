// Trainer profiles — PROMPT §13.
//
// Names, roles, and credentials below are sourced from the current live
// getagefit.com team roster (docs/CONTENT-STATUS.md → "Legacy Site
// Baseline"), captured August 2026 — this is real, audited content, not
// invented.
//
// `story` is now populated for every trainer with the detailed biography
// text from the live getagefit.com "Meet the Team" page (Demo #4
// follow-up), copied verbatim — not rewritten, summarized, or expanded.
// `philosophy` stays a bracketed placeholder: the source bios read as a
// single combined biography rather than a distinct "in their own words"
// coaching-philosophy statement, and per that follow-up's instructions we
// are not manufacturing a new "trainer philosophy" section that wasn't
// actually provided.
//
// Demo #5: reordered by seniority (client-supplied order, not
// alphabetical and not the prior array order). Robin Winkles removed from
// the roster per explicit direction — she did not appear in the supplied
// seniority list. Four trainers in that list had no existing entry at
// all (no bio/role/credentials/photo ever supplied): Angeline Jarvis,
// Jalen Curtis, Thea Thurston, Jim Zach — added below as fully bracketed
// placeholders, same convention as `needsPhilosophy`, pending their real
// information. Thea Thurston is confirmed a distinct person from founder
// Theo Thurston, not the same person under a different name.
//
// Demo #5 follow-up: Jim Zach's placeholders replaced with his real
// role/credentials/bio, sourced verbatim from his submitted certificates
// (NASM CPT, NASM Integrated Core Training, American Red Cross CPR/AED)
// and bio document — not invented. Christy Wall and Angeline Jarvis
// removed from the roster entirely per explicit direction. (Christy
// Wall's photo is still used decoratively on a few other pages —
// /consultation, /why-getagefit, /about — untouched, since that's
// outside the Trainer Bios section this file feeds.)
//
// Demo #5 follow-up 2: Jalen Curtis and Thea Thurston (both still
// bracketed placeholders, never received real bios) and Keith Stolle
// removed from the roster entirely per explicit direction. (Keith
// Stolle's photo/name are still used decoratively as a client
// transformation story on /programs and /transformations — untouched,
// since that's outside the Trainer Bios section this file feeds.)
//
// ⚠️ CONFIRM before launch: this roster may have changed since capture
// (new hires, departures). Cross-check against the current team page.
//
// Approved edit (client-directed): every literal "CPT" credential renamed
// to "NASM CPT" — wording change only, no items added or removed. Two
// trainers (Will Roberts, Ali Tabei) have no "CPT" entry in `credentials`
// at all, so nothing was renamed for them; see the audit note this edit
// produced for the resulting ambiguity against "all trainers completed
// NASM certification."
//
// Tish Strandboge removed from the roster entirely (client-directed).
// Her photo files remain on disk (public/images/trainers/tish-strandboge.webp,
// public/images/trainers/bio/tish-strandboge.webp) but are no longer
// referenced anywhere in the app.
//
// Post-launch management batch 1: `credentials` and `specialties` are
// split back into two separately-labeled display groups ("Certifications
// & Degrees" vs. "Specialties" — see TrainersGrid.tsx / TrainerBioModal.tsx),
// reversing the earlier "display together" decision above. Two data
// corrections followed directly from the new rule (verified NASM certs
// and verified degrees only in `credentials`): Maria Arellano's two
// degrees ("BS Biology & Spanish", "M.Ed. Education Administration") moved
// from `specialties` into `credentials`, and Will Roberts' "18+ years
// coaching experience" (tenure, not a certification) moved from
// `credentials` into `specialties`. Maria's "NASM Nutrition Coach" is
// newly added per direct management request, not inferred.
//
// Flagged, not silently classified: several non-NASM-named items stayed in
// `credentials` because they read as formal third-party certifications
// (not skill/focus descriptions) but are NOT verified NASM certifications
// or degrees, so their Category-A placement needs management confirmation:
// Isa Lozano's "Certified Behavior Change Specialist" (her own bio text
// calls this "NASM Behavior Change Specialist" — the credential string
// itself may be missing an "NASM" prefix, left as-is since renaming
// wasn't requested), Travis Strawser's "Certified Massage Therapist" and
// "Certified Stretch Coach", Jeff Venditte's and Jim Zach's "CPR/AED"
// entries, and all four of Ali Tabei's credentials ("Fitness Specialist",
// "Senior Fitness Specialist", "TRX Trainer", "Strength & Conditioning
// Coach") — this last set already carried a pre-existing, separately
// documented ambiguity (see the CPT-rename note above) about whether
// they're verified NASM credentials at all.
//
// Round 9 (client-directed credential updates): Will Roberts' "ACE
// Certified Personal Trainer (ACE-CPT)" added -- he had no credential on
// file at all before this, so it's an addition, not the "replace an
// incorrect NASM CPT" the request described (no NASM CPT was ever on file
// for him). James Petersen's "Balance & core training" specialty renamed
// "NASM Core and Balance Certification" and moved into `credentials` per
// direct instruction, plus "BS Environmental Sciences" added as a new
// degree. Both flagged, not independently verified: "NASM Core and
// Balance Certification" doesn't match NASM's standard certification
// catalog as otherwise documented in this file; implemented with the
// exact wording given rather than guessed at.
//
// Round 10 (client-directed): added `leadershipTitle: "General Manager"`
// to Maria Arellano and James Petersen -- both are General Managers in
// addition to being personal trainers. Shown above `role` on their card
// and expanded profile. No other field changed for either of them.
//
// Trainer Roster Update: Tolga Minic added (client-supplied headline and
// biography, used verbatim in `story`). `credentials` holds his 11
// client-supplied certifications verbatim (minor formatting only, e.g.
// adding a parenthetical for the issuing body, matching house style for
// Jim Zach's "CPR/AED (American Red Cross)" and Will Roberts' "ACE
// Certified Personal Trainer (ACE-CPT)"); nothing added or inferred
// beyond what was supplied. `specialties` is kept to background/clientele
// descriptors that aren't themselves named certifications (tenure,
// athletic history, client range) so the two sections don't duplicate
// each other -- items now covered by a named certificate (bodybuilding,
// Pilates, swimming) were removed from `specialties` once the
// corresponding credential was added; his full original bio wording is
// unchanged in `story`. No headshot is available yet; TrainersGrid.tsx's
// SLUGS_WITHOUT_PHOTO_YET now includes his slug so he renders the
// existing on-brand photo-placeholder (not a stock/AI photo) until a real
// headshot is supplied. Appended at the end of the roster rather than
// inserted into the existing client-supplied seniority order, since no
// seniority position was given for him.

export type Trainer = {
  slug: string;
  name: string;
  // Round 10 (client-directed): optional leadership title, shown ABOVE
  // `role` on both the card and the expanded profile, for the two
  // trainers who are also General Managers. Every card reserves this
  // line's height whether or not a given trainer has one set (see
  // TrainersGrid.tsx), so adding it to exactly two of thirteen trainers
  // doesn't make their cards taller or misaligned relative to the rest.
  leadershipTitle?: string;
  role: string;
  credentials: string[];
  specialties: string[];
  philosophy: string;
  story: string;
  photoLabel: string;
};

const needsPhilosophy =
  "[INSERT COACHING PHILOSOPHY, IN THIS TRAINER'S OWN WORDS]";

export const trainers: Trainer[] = [
  {
    slug: "maria-arellano",
    name: "Maria Arellano",
    leadershipTitle: "General Manager",
    role: "Certified Personal Trainer",
    credentials: [
      "NASM CPT",
      "NASM Nutrition Coach",
      "First Aid/CPR",
      "BS Biology & Spanish",
      "M.Ed. Education Administration",
    ],
    specialties: [],
    philosophy: needsPhilosophy,
    story: `Maria uses her experience with her own 12-Week Transformation to coach clients to lasting results, including proper techniques for training and why that's important. But it's also important to Maria that her clients are instilled with a love of working out. Her workouts are the perfect balance of intense and fun.

Fitness, in some form, has always been a part of Maria's life. She began dancing at the age of 5 and began teaching at a dance studio at the age of 14. She taught dance of many forms from 1986-2012. Part of those years were spent as the assistant director of the Georgetown High School Georgettes where she began her teaching career in 1996. She has since stepped away from her teaching career to focus on personal training, which she absolutely loves. Her favorite part is watching her clients become more fit, get stronger and healthier, and enjoy a better quality of life. Maria has been married for 28 years and has three children 24, 22 and 11. Maria loves to be outdoors. She loves to fish, hike, swim, walk, and eat.`,
    photoLabel: "Trainer photo needed",
  },
  {
    slug: "james-petersen",
    name: "James Petersen",
    leadershipTitle: "General Manager",
    role: "Certified Personal Trainer",
    // Round 9 (client-directed): "Balance & core training" moved here from
    // `specialties` below and renamed "NASM Core and Balance Certification"
    // per direct instruction — flagged, not independently verified: this
    // exact credential name doesn't match NASM's standard public
    // certification catalog as currently documented elsewhere in this
    // file (NASM CPT, Nutrition Coach, Senior Fitness Specialist,
    // Corrective Exercise Specialist, Behavior Change Specialist). Kept
    // verbatim as instructed rather than renamed to a guessed official
    // title. "BS Environmental Sciences" is a new addition, also
    // client-directed, not previously on file for James.
    credentials: [
      "NASM CPT",
      "NASM Nutrition Coach",
      "NASM Senior Fitness Specialist",
      "NASM Core and Balance Certification",
      "BS Environmental Sciences",
    ],
    specialties: ["200-hr community yoga training"],
    philosophy: needsPhilosophy,
    story: `James brings a unique approach to his coaching at Get Age Fit, which makes him a coveted trainer among elite clients. By using circuit training, high intensity interval training, and supersetting, along with time under tension training, his clients achieve results they can be proud of.

James lifted his first weight when he began swimming competitively at the age of 15. He continued to swim competitively at the collegiate level at Texas A&M University. It was then that he developed a passion for staying fit. He has a strong belief in functional movement improving quality of life to increase longevity through exercise and nutrition. His hobbies include daily yoga and meditation practice, running, swimming, biking, and hiking.`,
    photoLabel: "Trainer photo needed",
  },
  {
    slug: "tracie-stolle",
    name: "Tracie Stolle",
    role: "Certified Personal Trainer",
    credentials: ["NASM CPT"],
    specialties: ["Flexible training", "Time under tension", "Clients 19–85+"],
    philosophy: needsPhilosophy,
    story: `Tracie has been a dedicated personal trainer at Get Age Fit since early 2024, combining her passion for fitness with firsthand experience in the gym's 12-week transformation program. She brings empathy and insight to every client, shaped in part by her family's journey with type 1 and type 2 diabetes and her belief in the power of strength training and nutrition.

Working with clients ages 19 to 85+, Tracie creates personalized, flexible training plans inspired by a Body for Life approach, emphasizing time under tension for maximum results. Whether you're just starting or ready to level up, she's committed to helping you build strength, confidence, and lasting health.`,
    photoLabel: "Trainer photo needed",
  },
  {
    slug: "isa-lozano",
    name: "Isa Lozano",
    role: "Certified Personal Trainer",
    credentials: ["NASM CPT", "Certified Behavior Change Specialist"],
    specialties: [
      "Sustainable body recomposition",
      "Healthy relationship with fitness & nutrition",
    ],
    philosophy: needsPhilosophy,
    story: `Getting stronger, moving better, and feeling confident in your body at any age starts with the right approach.

Isabelle is a NASM Certified Personal Trainer and NASM Behavior Change Specialist with over three years of experience coaching adults in the healthy-aging demographic. She combines evidence-based training, behavior change, and practical nutrition strategies to help clients build strength, improve fitness, and create habits that last.

Her expertise extends beyond the gym. Isabelle has competed in the NPC Wellness division, earning 1st and 2nd place, giving her firsthand experience with disciplined training, nutrition, body composition, and the commitment required to achieve meaningful physical change.

Whether your goal is to lose weight, build strength, improve mobility, or simply feel more capable in your everyday life, Isabelle is here to help you make it happen.`,
    photoLabel: "Trainer photo needed",
  },
  {
    slug: "chip-collerain",
    name: "Chip Collerain",
    role: "Certified Personal Trainer",
    credentials: ["NASM CPT", "BS Mechanical Engineering"],
    specialties: ["Sustainable, doable lifestyle change"],
    philosophy: needsPhilosophy,
    story: `Chip's philosophy regarding health and fitness makes him a valuable asset to the Get Age Fit team. Chip's goal is to coach clients into changing their lifestyles in a way that is doable and fun. His clients learn to adopt a "want to" attitude over a "have to" attitude, which makes their health and fitness journeys long-lasting and sustainable. When not at the gym, Chip enjoys woodworking and scuba diving, two passions that give him fascinating stories to share with his clients and team.`,
    photoLabel: "Trainer photo needed",
  },
  {
    slug: "travis-strawser",
    name: "Travis Strawser",
    role: "Certified Personal Trainer",
    credentials: ["BS Business Administration (Marketing)", "NASM CPT", "Certified Massage Therapist", "Certified Stretch Coach"],
    specialties: ["Massage & stretch-assisted recovery"],
    philosophy: needsPhilosophy,
    story: `Travis brings a hands-on, results-driven approach to his coaching at Get Age Fit, combining deep knowledge of human anatomy with years of military discipline and professional bodywork experience. His background allows him to guide clients through strength training, functional mobility, and recovery techniques that elevate both performance and overall well-being. Travis specializes in educating clients on the why behind the movement — the form, the strategy, and the science — making him a go-to expert for those serious about long-term results.

Travis discovered his passion for physical training during his time in the military and has since evolved into a true human body guru. His love for helping others unlock their full potential fuels his work every day. Outside the gym, Travis is a devoted gamer, food enthusiast, and die-hard sports fan. He believes that fitness isn't just a routine — it's a lifestyle that should be understood, enjoyed, and sustained.`,
    photoLabel: "Trainer photo needed",
  },
  {
    slug: "will-roberts",
    name: "Will Roberts",
    role: "Fitness Coach",
    // Round 9 (client-directed): "ACE Certified Personal Trainer (ACE-CPT)"
    // added per direct instruction to correct his certification. Note: Will
    // had no NASM CPT (or any credential) on file before this -- `credentials`
    // was empty -- so this is an addition, not a replacement of an existing
    // entry, despite how the request was phrased.
    credentials: ["ACE Certified Personal Trainer (ACE-CPT)"],
    specialties: [
      "18+ years coaching experience",
      "Athletes through older adults",
      "Post-physical-therapy training",
    ],
    philosophy: needsPhilosophy,
    story: `With over 18 years of coaching experience, Will has worked with everyone from high level athletes to weekend warriors, young people to the elderly (4-87 years), extreme weight loss, "post-physical therapy" training…and everything in between.

Will has a passion for removing the limitations (aches, pains, weakness) that hold people back so they can go and have epic adventures!

In his own sports career, Will played several years of minor pro hockey before switching over and competing in American Ninja Warrior for three seasons, even making it to the finals in Las Vegas!

Will's life mission statement is to impart "strength and courage"!`,
    photoLabel: "Trainer photo needed",
  },
  {
    // Client-supplied order spells this "Neon Leuong"; kept as the
    // existing "Neon Luong" already in this file (same person, existing
    // spelling preserved rather than guessed at) — flagged for
    // confirmation, see the audit report.
    slug: "neon-luong",
    name: "Neon Luong",
    role: "Certified Personal Trainer",
    credentials: ["BS Kinesiology", "NASM CPT"],
    specialties: ["Body recomposition", "Hypertrophy & performance"],
    philosophy: needsPhilosophy,
    story: `As a first-generation immigrant, Neon struggled to find his identity in his early 20s. Fitness and physical activities provide a haven for him to express himself. Dabbling into calisthenics, bodybuilding, weightlifting, and powerlifting, Neon realized the positive impact of physical movements on the human body. His first client was actually his mother, who was undergoing menopause in her 60s. Helping his mom regain fitness and independence, he discovered he can meddle his passion for fitness and helping others. After his realization, he decided to major in Kinesiology. Going through his personal training journey in various settings such as commercial gyms, private corporate fitness centers, in-home training, etc., he has acquired much experience in empowering others through fitness. Priding himself on being evidence-based, he specializes in helping clients with both body recomposition goals (muscle gain, fat loss) and performance-oriented goals (faster, bigger, more powerful).`,
    photoLabel: "Trainer photo needed",
  },
  {
    slug: "jeff-venditte",
    name: "Jeff Venditte",
    role: "Certified Personal Trainer",
    credentials: ["NASM CPT", "CPR/AED", "NASM Corrective Exercise Specialization"],
    specialties: ["Corrective exercise"],
    philosophy: needsPhilosophy,
    story: `Throughout my life, I have participated in a range of sports and physical activities. Upon beginning my professional career in engineering and sales, I encountered significant workplace pressures and found it increasingly difficult to allocate time for both family and personal wellness. Years of inconsistent exercise and suboptimal dietary choices eventually led to health concerns that necessitated a shift in my lifestyle. This realization prompted my retirement and a renewed commitment to regular exercise; however, sustaining consistency initially remained a challenge.

At my wife's suggestion, we enrolled in a 12-week transformative program at GAF. The measurable improvements and genuine enjoyment from this experience encouraged us to continue beyond the initial session. During this period, I discovered a passion for supporting others on their own paths to wellness. As a result, I pursued further training in fitness and achieved certification as a NASM Certified Personal Trainer (CPT).

I am dedicated to assisting individuals who aim to enhance muscle mass, strength, balance, and overall well-being. Outside the gym, I remain current with advancements in fitness research, actively participate in our daughters' lives, and enjoy activities such as golfing, camping, hiking, walking our dogs, and maintaining our yard (not really much fun, but good exercise).`,
    photoLabel: "Trainer photo needed",
  },
  {
    slug: "ali-tabei",
    name: "Ali Tabei",
    role: "Certified Personal Trainer",
    credentials: ["Fitness Specialist", "Senior Fitness Specialist", "TRX Trainer", "Strength & Conditioning Coach"],
    specialties: ["Bodybuilding & fitness background"],
    philosophy: needsPhilosophy,
    story: `Ali is a Body Transformation Specialist, an IFBB athlete, a Mr. Wisconsin Bodybuilding Champion, and Bodybuilding Specialist. In addition to the certifications listed above, he also has specializations in Weight Loss Management and Nutrition Specialist. Ali has over 20 years of experience and a strong passion for helping people achieve sustainable results. He works with clients at all levels, from complete beginners to elite athletes and competitive bodybuilders.

Whether your goal is to lose body fat, improve overall health, manage weight long-term, prevent disease, train for an athletic or bodybuilding career, or gain a solid understanding of fitness and nutrition, Ali has the expertise to guide you safely and effectively.

Ali believes fitness is a way of life, not a temporary fix. He specializes in helping clients overcome physical limitations, build confidence, and achieve long-term success through structured training, smart programming, and sustainable nutrition strategies.`,
    photoLabel: "Trainer photo needed",
  },
  {
    slug: "robert-dolan",
    name: "Robert Dolan, MD",
    role: "Personal Trainer & Physician",
    credentials: ["MD, NYU School of Medicine", "NASM CPT", "NASM Nutrition Coach"],
    specialties: [
      "Strength & cardiovascular health",
      "Clients returning from deconditioning, injury, or illness",
    ],
    philosophy: needsPhilosophy,
    story: `Robert brings a unique blend of medical training and hands-on coaching to his work at Get Age Fit. With a strong foundation in human physiology and movement, he focuses on helping clients build strength, improve cardiovascular fitness, and move with confidence as they age.

Robert began strength training as a teenager and later trained as a physician, serving as a medical officer in the U.S. Navy. These experiences shaped his disciplined, practical approach to health, performance, and long-term resilience.

His coaching style is especially well-suited for clients who are deconditioned, returning from injury or illness, or who value clear instruction and proper technique. Robert believes that well-designed strength and cardio training are among the most effective tools for improving health and quality of life over time.

After meeting Theo Thurston, Robert was drawn to the mission and culture of Get Age Fit. He is passionate about helping clients feel stronger, more capable, and more confident in their bodies, while creating a supportive environment where steady, sustainable progress can thrive.`,
    photoLabel: "Trainer photo needed",
  },
  {
    slug: "paula-jones",
    name: "Paula Jones",
    role: "Certified Personal Trainer",
    credentials: ["NASM CPT"],
    specialties: ["NFF Figure Competitor", "British Horse Society Instructor"],
    philosophy: needsPhilosophy,
    story: `Paula's belief in and approach to strong, healthy living has deep roots. She worked as a trainer with Get Age Fit in 2021 and 2022. After spending time in Portugal, she returned to Texas following the passing of her husband. His battle with cancer deepened her belief in the importance of maintaining health through strength training, regular exercise, and a balanced lifestyle—especially as we age. With an even greater commitment to health and fitness, Paula joined the Get Age Fit team again. Outside the gym, Paula enjoys time with her horse, Topaz, along with thrifting, reading, dancing, traveling, and spending time with family and friends. Most weekends are dedicated to church and relaxing. Paula is passionate about helping clients achieve their goals, and would love to have you on her schedule!`,
    photoLabel: "Trainer photo needed",
  },
  {
    slug: "jim-zach",
    name: "Jim Zach",
    role: "Certified Personal Trainer",
    credentials: ["NASM CPT", "NASM Integrated Core Training", "CPR/AED (American Red Cross)"],
    specialties: ["Strength, confidence & mobility at any age"],
    philosophy: needsPhilosophy,
    story: `After 25 years as a business owner, I decided to pursue something that had already become a major part of my life—fitness. Strength training, prioritizing nutrition, and challenging myself became things I genuinely looked forward to every day, and I realized I wanted to help others experience that same feeling.

As a NASM Certified Personal Trainer with additional training in Integrated Core Training and CPR/AED certification, my goal is to meet people where they are and help them build strength, confidence, and healthier habits that last.

I'm excited to join the GET Age Fit team and believe that at any age, we can continue to challenge ourselves, build confidence, improve our mobility, and get stronger!

Please come in and let me show you how to look and feel your best!`,
    photoLabel: "Trainer photo needed",
  },
  {
    slug: "tolga-minic",
    name: "Tolga Minic",
    role: "Certified Personal Trainer",
    credentials: [
      "ISSA Personal Trainer Certification",
      "Professional Personal Trainer Certificate (Bodybuilding Federation)",
      "1st Class Bodybuilding Certificate for Assistant Coach",
      "2nd Class Bodybuilding Certificate for Assistant Coach",
      "1st Class Pilates Trainer Certificate",
      "1st Class Swimming Coach Certificate",
      "Lagree Megaformer Instructor Certificate",
      "Plyometrics and Olympic Lifting Certificate",
      "TREPS Academy of Nutrition and Dietetics – Fitness Nutrition Certificate",
      "Istanbul University – Functional Sports Anatomy Certificate",
      "Life Fitness Experience Day Certificate",
    ],
    specialties: [
      "15+ years of coaching experience across premium clubs, resorts, and his own private studio",
      "Former competitive swimmer & Turkey National American football player",
      "Beginners and older adults to competitive athletes & post-physical-therapy clients",
    ],
    philosophy: needsPhilosophy,
    story: `With over 15 years of coaching experience across premium fitness clubs, resorts, team environments, and my own private studio in Istanbul, I build training programs that meet clients exactly where they are. From first-time beginners and older adults to competitive athletes and clients rebuilding strength after physical therapy, I combine structured progressions with real-world accountability.

My background spans strength and conditioning, bodybuilding, functional training, Pilates, swimming, and athletic performance. Whether your goal is pain-free movement, body recomposition, or peak performance, every program is tailored to your body, pace, and long-term results.`,
    photoLabel: "Trainer photo needed",
  },
];

// Homepage preview shows a handful of trainers, not the full roster.
export const featuredTrainerSlugs = ["james-petersen", "robert-dolan", "isa-lozano"];
