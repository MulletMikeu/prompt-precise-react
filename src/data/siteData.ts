/** Canonical origin — apex, no trailing slash. Absolute URLs build from this. */
export const SITE_URL = "https://godhans.com";

/**
 * Stable @id of the one canonical LocalBusiness node (emitted by
 * <BusinessSchema/>). Anything that needs to *reference* the business —
 * Review/itemReviewed, WebPage/about — points here instead of restating a
 * partial copy of the business.
 */
export const BUSINESS_ID = `${SITE_URL}/#business`;

/** Stable @id of the WebSite node (also emitted by <BusinessSchema/>). */
export const WEBSITE_ID = `${SITE_URL}/#website`;

/**
 * The two named people behind the company, and the only source for either
 * name, role or Person @id. Nothing may retype "Michael Godbersen", "Owner",
 * "James Godbersen" or "Crew Leader" as a literal again: the visible H2s on
 * /about, the portrait alt text, the author byline on the guide pages and every
 * Person node in the structured data all read from here.
 *
 * `personId` is the stable @id of each Person node. Those nodes are emitted in
 * two places on purpose:
 *
 *   - <BusinessSchema/> emits a lean stub site-wide (name, jobTitle, url,
 *     worksFor) so LocalBusiness.founder and .employee resolve inside the same
 *     @graph on every page instead of dangling.
 *   - /about emits the full node — portrait, knowsAbout, description — under
 *     the SAME @id. Matching @ids are one entity in JSON-LD, so the two merge
 *     on /about rather than duplicating.
 *
 * AUTHOR is Michael specifically because he is the sole author of the site's
 * content. James is the crew leader and does not author pages, which is why
 * only AUTHOR feeds <AuthorByline/>. Michael is the single owner and founder
 * (owner ruling 2026-11-23, godhans-shared/DECISIONS-addendum-2026-11-23.md);
 * James was listed as "Co-Owner" until Ship O and must not be again.
 */
export const AUTHOR = {
  name: "Michael Godbersen",
  role: "Owner",
  personId: `${SITE_URL}/about#michael`,
} as const;

/** Crew leader, Michael's brother. Named but never an author — see the note on AUTHOR. */
export const JAMES = {
  name: "James Godbersen",
  role: "Crew Leader",
  personId: `${SITE_URL}/about#james`,
} as const;

/**
 * The year Godhans began operating in Onslow County. Single source for every
 * experience claim on the site.
 *
 * Prefer "since 2013" in prose over a computed span. `BUSINESS.yearsInBusiness`
 * does compute one, but only from __BUILD_YEAR__ (a build-time define, never
 * `new Date()` at runtime) so a prerendered page cannot drift from the clock of
 * whoever loads it — see the `define` note in vite.config.ts.
 *
 * `BUSINESS.founded` and `BUSINESS.yearsInBusiness` both derive from this.
 * Never write a years-of-experience figure that does not resolve back here:
 * batch 5 found a page claiming "more than twenty years", which was wrong.
 */
export const YEAR_FOUNDED_LOCAL = 2013;

export const BUSINESS = {
  name: "Godhans Tree Company",
  legalName: "Godhans LLC",
  shortName: "Godhans",
  tagline: "We Take On The Jobs Others Won't",
  phone: "(618) 704-4861",
  phoneHref: "tel:+16187044861",
  phoneRaw: "+16187044861",
  email: "godhanstree@gmail.com",
  emailHref: "mailto:godhanstree@gmail.com",
  address: {
    street: "4445 Gum Branch Rd",
    city: "Jacksonville",
    state: "NC",
    zip: "28540",
    full: "4445 Gum Branch Rd, Jacksonville, NC 28540",
  },
  /**
   * The actual business pin at 4445 Gum Branch Rd — matches the Google Business
   * Profile and the Local Falcon grid origin.
   *
   * These were 34.7541, -77.4302 until 2026-09-30, which is downtown
   * Jacksonville, roughly 4.9 miles southeast of the shop. Every consumer of
   * this constant reads it (LocalBusiness/geo, the geo.position and ICBM meta
   * tags, the Google Maps deep link), so the whole site pointed at the wrong
   * place while the embedded map on /service-area was already correct.
   *
   * Do not round these. Do not restate them anywhere — the meta tags used to
   * carry their own hardcoded copy, which is how the two drifted apart.
   */
  coordinates: { lat: 34.8202161, lng: -77.458531 },
  hours: "Open 24 Hours — 7 Days a Week",
  hoursShort: "24/7",
  founded: YEAR_FOUNDED_LOCAL,
  // Build-time constant, not `new Date()` — see the `define` note in vite.config.ts.
  // Derives from the constant too: this line used to repeat the literal 2013,
  // which meant the "one source of truth" had two places to edit.
  yearsInBusiness: __BUILD_YEAR__ - YEAR_FOUNDED_LOCAL,
  // The ONLY place a review count lives. Every visible count, the /reviews
  // meta description, and the hero chip read from here — see the list in
  // README under "Review count". Update this when the Google total moves.
  // 27 -> 30 in Ship J (2026-10-24), on the owner ruling in
  // godhans-shared/DECISIONS-addendum-2026-10-24-john.md, and independently
  // confirmed the same day against the live Google Business Profile: the
  // knowledge panel reads "30 Google reviews" at "5.0". Both numbers were
  // checked, not just the one that changed.
  // 30 -> 33 in Ship L (2026-11-21), on the owner's job prompt
  // godhans-shared/prompts/homepage-hero-v1.md. NOT independently re-checked
  // against the live profile in that ship — see ships/2026-11-21-ship-l.md.
  reviewCount: 33,
  reviewRating: "5.0",
  // Same rule as reviewCount: the only place the job total lives. Read by the
  // homepage hero form card and intro, TRUST_STATS and CREDENTIAL.bullets.
  jobsCompleted: "3,500+",
  primaryCity: "Jacksonville, NC",
  county: "Onslow County",
  social: {
    // Facebook's canonical profile URL, not the /profile.php?id= form — that
    // one 301s here, and `sameAs` should name the destination rather than a
    // redirect hop.
    // Ship O (2026-11-23): the page's vanity URL since 2026-10-26 (see
    // godhans-shared/DECISIONS-addendum-2026-10-26-citations.md). Verified in a
    // browser the same day.
    facebook: "https://www.facebook.com/godhanstreecompany",
    youtube: "https://www.youtube.com/@Godhanstree",
    // Directory profiles, each opened and checked in a browser 2026-11-23.
    // Final URLs, not redirect hops. Used for LocalBusiness.sameAs.
    yelp: "https://www.yelp.com/biz/godhans-tree-company-jacksonville-2",
    bbb: "https://www.bbb.org/us/nc/jacksonville/profile/tree-service/godhans-0593-90334103",
    houzz: "https://www.houzz.com/professionals/tree-services/godhans-tree-company-pfvwus-pf~257203744",
    nextdoor: "https://nextdoor.com/pages/godhans-jacksonville-nc/",
  },
  // Was https://g.page/godhans, a retired short-link that 301s to a Google
  // *search* for "godhans", not to the profile. The CID is the one in the
  // /service-area map embed (0x6af5edd22ef362ab); it opens the Godhans Tree
  // Company place at 4445 Gum Branch Rd (checked in a browser 2026-11-23).
  gbpUrl: "https://www.google.com/maps?cid=7707327824301089451",
  credentials: [
    "$2M Liability & Workers' Comp — Insured",
    "Every Machine Individually Insured",
    "Bondable for Commercial Work",
    "Veteran-Owned & Disabled-Veteran Owned",
    "24/7 Emergency Response",
    "Free Estimates",
    // Standing offer, owner-approved 2026-11-23 (Ship P).
    "Free Annual Tree Inspection",
  ],
} as const;

/**
 * A large tree hard against, or leaning over, a house.
 *
 * Hoisted out of PRICING because two entries describe this same job from
 * different directions — `nearHouse.besideStructure` (any mature tree beside a
 * structure) and `largePine.leaningOverHouse` (the pine case) — and batch 5
 * shipped them disagreeing at the top end, $8,000 against $7,000. The owner's
 * ruling is $6,000–$8,000, so both now read from one binding rather than two
 * numbers someone has to remember to keep in step.
 */
const BESIDE_STRUCTURE = "$6,000–$8,000";

/**
 * THE PINE LADDER — the owner's ruling, and the single source for every pine
 * figure on the site.
 *
 * This replaced an unresolved conflict: `largePine.openYard` ($3,000–$4,000)
 * used to be described as "80 ft+" with no diameter, while a separate same-tree
 * example put an 80–90 ft pine of 3+ ft diameter at ~$6,000 in an open yard.
 * Those two read as a contradiction because height alone was doing the work.
 * The owner's resolution is that **diameter at breast height is the variable**,
 * and the ladder below is how the three tiers actually price. The old
 * "3+ ft / 80–90 ft open yard" wording is gone; do not reintroduce it.
 *
 * Each tier carries its own size, site and price so a heading, a table row and
 * an FAQ answer cannot drift from each other — they all read from here.
 *
 * `tier2.price` is ~$6,000 WITH STUMP GRINDING INCLUDED. That is a bundled
 * total, not a stump figure: it must never be split into a stump-only number,
 * least of all on /tree-removal-cost-north-carolina (see the note on `stump`).
 */
const PINE_LADDER = {
  tier1: {
    size: "70–80 feet tall, about 28–32 inches in diameter at breast height",
    shortSize: "70–80 ft, 28–32 in",
    site: "open yard",
    price: "$3,000–$4,000",
    note: "We do these quite frequently.",
  },
  tier2: {
    size: "about 90 feet tall, about 36–38 inches in diameter",
    shortSize: "about 90 ft, 36–38 in",
    site: "behind the house with some room to work",
    price: "$6,000",
    note: "Stump grinding included. Closer in than this, the same size sits in the beside-the-structure band.",
  },
  tier3: {
    size: "90–100 feet tall",
    shortSize: "90–100 ft",
    site: "leaning over the house with obstacles — a shed, a fence, a power line",
    price: "$10,000+",
    note: "Not common, but they happen.",
  },
} as const;

/**
 * Why tier 2 costs almost double tier 1 — the owner's reasoning, in figures.
 *
 * These are equipment and workload facts rather than service prices, but they
 * live here for the same reason everything else does: the cost page quotes them,
 * and a number quoted in prose that is not in this file is a number that will
 * eventually drift. `sawBig`/`sawSmall` are what the saws cost us, NOT anything
 * a customer is charged — never render them as a line item.
 */
const PINE_WHY_DOUBLE = {
  sawThreshold: "about 36 inches",
  sawBig: "$2,500–$3,000",
  sawSmall: "about $1,000",
  tier1Logs: "roughly 6–7 logs at 8–10 feet",
  tier1Loads: "often one load",
  tier2Logs: "8–10 big pieces",
  bucketReach: "60–70 feet",
  ourLift: "90 feet",
} as const;

/**
 * PRICING — the single source of truth for every price shown on the site.
 * Nothing anywhere should hardcode a dollar range; import from here and
 * interpolate. Change a number once, it changes everywhere. (Phase 2.)
 */
export const PRICING = {
  removal: {
    minimum: "$800",
    most: "$1,500–$3,500",
    large: "$3,500–$6,000",
    exceptional: "$10,000+",
    summary:
      "Removals start at an $800 minimum. Most run $1,500–$3,500; large or hazardous trees run $3,500–$6,000, and exceptional jobs — tight access, severe hazards, complex rigging — start at $10,000 and go up.",
  },
  trimming: {
    minimum: "$800",
    standard: "$800–$1,500",
    lift: "$1,500+",
    large: "$3,000+",
    summary:
      "Trimming starts at an $800 minimum. Standard trimming with no lift runs $800–$1,500; lift access for high canopies or work over the roof is $1,500+, and large oaks or difficult-access jobs run $3,000+.",
    /**
     * Storm-prep weight reduction, which is a different job from general
     * trimming and is quoted differently. `overRoof` is the typical figure for
     * taking load off the limbs that actually sit over the house — the single
     * most requested piece of hurricane prep we do. `fewLowLimbs` is the small
     * version: one to three low limbs, no lift, usually an hour or two.
     *
     * Both sit inside the `lift` ($1,500+) band rather than contradicting it:
     * work over a roof needs the lift, which is what sets that floor.
     */
    weightReductionOverRoof: "$1,500–$2,000",
    fewLowLimbs: "about $1,000",
  },
  /**
   * Stump grinding prices its own way: it is measured work, not a crew-day, so
   * it has a far lower minimum than removal/trimming and a per-inch rate on top.
   * The $800 excavation figure is a *different service* (full stump excavation
   * with fresh fill) — never collapse it into the grinding numbers.
   */
  stump: {
    minimum: "$200",
    perInch: "$6 per inch",
    most: "$200–$500",
    excavation: "$800",
    depthStandard: "10 inches",
    depthMax: "10+ inches",
    // Two forms of the same figure. `industryNorm` is the noun ("the industry
    // norm is 6–8 inches"); `industryNormAdj` modifies a following noun ("the
    // 6–8 inch industry norm"), which needs the singular. Pick by grammar.
    industryNorm: "6–8 inches",
    industryNormAdj: "6–8 inch",
    /**
     * Old-growth oak and pine stumps, which price nothing like the 2–3 ft
     * stumps `most` describes. Kept as its own figure so the ordinary range
     * never gets stretched to cover the outliers.
     */
    largest: "$1,500+",
  },
  /**
   * Emergency work on a tree that is ON a structure. Priced separately from
   * `removal` because almost none of the cost is the tree: it is after-hours
   * mobilization, crane or lift time, rigging a loaded trunk off a roof in
   * pieces, working around weather, and tarping the opening before we leave.
   */
  emergency: {
    structure: "$6,000–$15,000+",
  },
  /**
   * Resistograph testing, priced per tree rather than folded into the estimate.
   * The first two trees carry the setup; each extra tree on the same visit is
   * marginal time, which is why the rate halves after two. `minimum` exists so a
   * single-tree call is not quoted below the cost of turning up.
   */
  resistograph: {
    first2PerTree: 200,
    additionalPerTree: 100,
    minimum: 200,
  },
  /**
   * Looking at a tree, as its own service — and the distinction between the
   * two kinds is the whole point of carrying these figures.
   *
   * A free estimate is what happens when someone is considering WORK: we come
   * out, look, and price the job. An arborist health and risk assessment is a
   * different product — a written opinion on whether a tree is safe and what
   * it needs, bought on its own, with no work necessarily following. Charging
   * for the first would be sharp practice; giving away the second would make
   * it worthless, because an assessment nobody pays for is an assessment
   * nobody is accountable for.
   *
   * `assessmentScope` is what the base price covers; `assessmentMaxTrees` is
   * where a yard stops being a yard and starts being a survey.
   */
  inspection: {
    assessment: "$300–$500",
    assessmentScope: "two or three trees",
    assessmentMaxTrees: "about ten",
  },
  /**
   * Removals where the tree is close enough to the house that position, not
   * size, sets the price. `typical` includes the stump.
   */
  nearHouse: {
    typical: "$1,300",
    mature: "$2,000–$3,200",
    besideStructure: BESIDE_STRUCTURE,
  },
  /**
   * Cabling and bracing — supplemental support hardware, priced per tree.
   * Both system types (steel-cable-and-hardware, or a non-invasive synthetic
   * wrap) land in the same range, so the choice is the customer's and not a
   * price decision.
   */
  cabling: {
    typical: "$1,500–$2,500",
    large: "$4,000+",
  },
  /**
   * Large pine removal — the tree we remove most in Onslow County.
   *
   * Every figure here reads from PINE_LADDER above, which is the owner's ruling
   * on how pine prices by DIAMETER rather than height alone. Two overlaps to be
   * aware of before editing:
   *
   *  - `removal.large` ($3,500–$6,000) is the general "large or hazardous
   *    tree" band. `openYard` starts $500 under it, because a 28–32 inch pine
   *    with nothing around it is the easy end of "large" — not a contradiction,
   *    but do not average the two.
   *  - `leaningOverHouse` is the same job as `nearHouse.besideStructure` seen
   *    from the pine side. They used to disagree at the top end ($7,000 vs
   *    $8,000); the owner ruled for $6,000–$8,000, and both now read the
   *    BESIDE_STRUCTURE binding above. Do not re-split them into two literals.
   */
  largePine: {
    openYard: PINE_LADDER.tier1.price,
    behindHouse: PINE_LADDER.tier2.price,
    leaningOverHouse: BESIDE_STRUCTURE,
    withObstacles: PINE_LADDER.tier3.price,
    ladder: PINE_LADDER,
    whyDouble: PINE_WHY_DOUBLE,
  },
  /**
   * Organic debris hauling (trees, brush, leaves) as a standalone service —
   * no demolition, no construction waste, no household junk.
   */
  debris: {
    minimum: "$800",
    perTrailer: "$400",
    localRadiusMiles: 5,
    trailersAtMinimum: "about two full trailers",
    bigTreeLoads: "3–5 loads",
  },
  /**
   * What the owner will and will not put a number on from a photo.
   *
   * These are the owner's own ballpark figures, and they are deliberately NOT
   * folded into `removal` — they answer a different question. `removal` is what
   * a job costs once we have seen it; this is the most that can honestly be said
   * before we have. `nearStructureFloor` is a floor, not a range, because the
   * honest answer above it is a site visit (see `stories.photoLimit`).
   */
  photoEstimate: {
    smallPineSize: "12–18 inches in diameter and 30–45 feet tall",
    smallPine: "$1,500–$2,500",
    nearStructureFloor: "over $5,000",
  },
  stories: {
    /**
     * NOT an average, and must never be presented as one — it is the step from
     * PINE_LADDER tier 2 to tier 3, which is where the owner's "same tree, two
     * prices" point actually lives: a pine of roughly one size, priced twice
     * because of what is underneath it.
     *
     * Reads from PINE_LADDER so it cannot drift from the ladder on the cost
     * page. Also rendered on /tree-removal-jacksonville-nc (TreeRemoval.tsx),
     * so editing this string changes two pages, not one — that is approved.
     */
    sameTree:
      `This is not an average — it is the same tree in two places. A pine of ${PINE_LADDER.tier2.shortSize} ${PINE_LADDER.tier2.site} is about ${PINE_LADDER.tier2.price}, stump grinding included. Put a pine of ${PINE_LADDER.tier3.shortSize} ${PINE_LADDER.tier3.site}, so nothing can be dropped and every piece has to be sectioned and rigged out, and it is ${PINE_LADDER.tier3.price}. The tree barely changed — the obstacles did.`,
    /**
     * The limit on photo estimates, in the owner's terms. Kept as prose rather
     * than a figure because the point of it is the refusal to give a figure.
     */
    photoLimit:
      "From photos you cannot tell a 28-inch, 75-foot pine from a 34-inch, 95-foot pine — even standing under it, that call is hard. And that difference is the difference between a lift and a climb, and between one day and two. We run a 90-foot lift, so it is rare that a top can't be reached or rigged; what the photo can't settle is how long getting to it takes.",
    /**
     * The owner's Gene Circle sentence, and the plainest statement on the site
     * that diameter rather than height sets a pine's price.
     *
     * APPROVED COPY, FIXED WORDING. This is a 219-character owner ruling
     * reproduced character for character, including the straight apostrophes
     * and the en dash in the price range. Do not reword it, re-punctuate it,
     * or round its figures — it is quoted verbatim in the ship record and
     * checked against the rendered page.
     *
     * Why the two dollar figures are literals here when nothing else in this
     * file's prose is: they are JOB HISTORY, not price bands. `$3,000–$4,000`
     * happens to equal `PINE_LADDER.tier1.price` today, and interpolating it
     * would quietly couple a past job's invoice to a live price band — so if
     * the owner ever moves tier 1, this sentence would silently restate the
     * new band as something we once charged. The coincidence is also the
     * evidence: the same $3,000–$4,000 buys a 70–80 ft tier-1 pine and this
     * 120 ft one, because both measure ~28 in at the base. Coupling the two
     * numbers would destroy exactly the point the sentence makes.
     *
     * Rendered on /tree-removal-cost-north-carolina (the A/B treatment arm),
     * so editing this string is a mid-test content change to one arm.
     */
    geneCircle:
      "Height doesn't set a pine's price; trunk diameter and log size do. Our Gene Circle pine stood 120 ft with a 28 in base: rigged over a fence, it ran $8,500. The same tree in an open field is a one-day, $3,000–$4,000 job.",
    mobilization:
      "Why we have an $800 minimum: getting a full crew and equipment to your property is the biggest fixed cost of any job. That's why we don't do $200 quick cuts — and why the crew that shows up can handle anything, from a single limb to a 90-foot removal over your roof.",
    position:
      "Position matters more than size. A 70-foot pine in an open yard drops in one piece; the same tree three feet off your bedroom wall comes down in sections on ropes, and that is the difference in the number.",
  },
} as const;

/**
 * The storm / insurance lead block, rendered above the fold on BOTH
 * /emergency-tree-service-jacksonville-nc (storm cleanup was merged into it in Ship M).
 *
 * One constant, two pages, so the two can never drift — and so this exact
 * wording is the only version of it anywhere. It is approved copy: do NOT
 * strengthen it. Specifically, never write "you pay nothing", "we waive your
 * deductible", or "guaranteed covered" — we bill the insurer and work the claim,
 * which is not the same as promising an outcome we do not control.
 */
export const STORM_LEAD = {
  body:
    "Tree on your house? Our first job is stopping the damage. We get the tree off and tarp any openings as fast as it can be done safely — because water getting in is what turns a bad day into a major repair. We bill your insurance directly and work with your adjuster, doing everything we can so your cost stays at your normal deductible.",
  ctaLabel: `Call ${BUSINESS.phone} — 24/7.`,
} as const;

/**
 * ENTITY_STATEMENT: the one "who we are / known for" line (playbook D05-11,
 * D07-2, D09-9). Owner-approved 2026-12-10, recorded in godhans-shared
 * DECISIONS.md. The same words go on the homepage intro, the About opening,
 * the LocalBusiness description and the GBP description, so never reword it
 * in one place only. The job count is read from BUSINESS, never typed.
 * "bill your insurance directly" is the approved first clause of the
 * 2026-10-10 insurance hedge; it makes no promise about cost.
 */
export const ENTITY_STATEMENT = `${BUSINESS.name} is a tree service in ${BUSINESS.address.city}, ${BUSINESS.address.state}. When a storm puts a tree on your house, we remove it, document it for your adjuster and bill your insurance directly. Over ${BUSINESS.jobsCompleted.replace('+', '')} jobs handled safely in ${BUSINESS.county} since ${BUSINESS.founded}.`;

/**
 * CREDENTIAL — single source of truth for the trust/credential block rendered by
 * <WhyChooseGodhans/> across service + city pages (Phase 4). No page hardcodes
 * this text. "since 2013" is operating history; the LLC bullet carries no year —
 * the two must never collapse into "the LLC is 13 years old."
 */
/** Audience-dependent noun in the equipment-insurance sentence. */
export type DamageNoun = "home" | "property";

export const CREDENTIAL = {
  legalName: "Godhans LLC",
  sosId: "1961439",
  heading: `Veteran-Owned, Family-Operated — Serving ${BUSINESS.county} Since ${BUSINESS.founded}`,
  bullets: [
    "Veteran-owned & disabled-veteran-owned",
    "Family-operated — you talk to the people doing the work",
    `Serving ${BUSINESS.county} since ${BUSINESS.founded} — ${BUSINESS.jobsCompleted} jobs`,
    "$2M general liability + workers' comp; every machine individually insured",
    "Godhans LLC — registered & active with the NC Secretary of State (SoSID 1961439)",
  ],
  /**
   * The damage noun is the only thing that varies by audience: a homeowner
   * reads "damages your home", a commercial buyer reads "damages your
   * property" (they may not own a home on the site at all). Everything else in
   * the sentence is identical, so this stays one string rather than two.
   * Defaults to "home" — every existing caller keeps its current wording.
   */
  equipmentInsurance: (damageNoun: DamageNoun = "home") =>
    `$2M general liability and workers' comp on every job — and every machine, including the spider lift, is individually insured. If a contractor's equipment isn't on the policy and it damages your ${damageNoun}, you hold the bill. Ours is covered.`,
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Service Area", href: "/service-area" },
  { label: "Reviews", href: "/reviews" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

export const SERVICES = [
  {
    id: "tree-removal",
    name: "Tree Removal",
    slug: "tree-removal",
    href: "/tree-removal-jacksonville-nc",
    headline: "Safe, Controlled Removal — Any Size Tree",
    description:
      "Large-format boom trucks, strict safety protocols, and a crew that doesn't leave until your yard is cleaner than we found it. No job too big, no property too complex.",
    features: [
      "All tree sizes — from small ornamentals to 100ft+ hardwoods",
      "Safe, controlled felling with zero property damage",
      "Complete debris removal and haul-away",
      "Site cleanup and haul-away after removal",
      "Emergency removals available 24/7",
    ],
    metaTitle: "Tree Removal Jacksonville NC | Godhans Tree Company",
    metaDesc:
      `Expert tree removal in Jacksonville, NC. Veteran-owned, fully insured, boom trucks on every job. Free estimates — call ${BUSINESS.phone}.`,
  },
  {
    id: "tree-trimming",
    name: "Tree Trimming",
    slug: "tree-trimming",
    href: "/tree-trimming-jacksonville-nc",
    headline: "Arborist-Led Crown Work. Done Right.",
    description:
      "Precision thinning, pruning, raising, shaping, and dead branch removal. Michael reads every tree before we touch it — sound cuts, not guesswork.",
    features: [
      "Crown thinning and reduction",
      "Deadwood and hazard limb removal",
      "Vista pruning and canopy raising",
      "Storm damage trimming",
      "Commercial and residential properties",
    ],
    metaTitle: "Tree Trimming Jacksonville NC | Godhans Tree Company",
    metaDesc:
      `Professional tree trimming in Jacksonville, NC. Arborist-led crew, precise results. Free estimates — call ${BUSINESS.phone}.`,
  },
  {
    id: "stump-grinding",
    name: "Stump Grinding",
    slug: "stump-grinding",
    href: "/stump-grinding-jacksonville-nc",
    headline: "Gone to Ground Level. No Regrowth.",
    description:
      `Full reclamation of your yard. Ground ${PRICING.stump.depthStandard} below grade as standard — deeper than the ${PRICING.stump.industryNormAdj} norm — so the spot takes sod, concrete or a replant. Grinding never removes every bit of root below grade; full excavation is a separate service.`,
    features: [
      "Ground 10+ inches below grade — deeper than the 6–8 inch norm",
      "Root flare grinding available",
      "Most grindings hauled away or spread as mulch, your call",
      "Ready to replant or landscape immediately",
      "Single stumps or full-property clearing",
    ],
    metaTitle: "Stump Grinding Jacksonville NC | Godhans Tree Company",
    metaDesc:
      `Stump grinding in Jacksonville, NC. Ground to grade, debris removed, yard restored. Free estimates — ${BUSINESS.phone}.`,
  },
  {
    id: "emergency-tree-service",
    // Ship M (2026-11-21): one 24/7 page. The separate storm-cleanup entry
    // and page were merged in here; /storm-cleanup-jacksonville-nc 301s to it.
    name: "Emergency & Storm Cleanup",
    slug: "emergency-tree-service",
    href: "/emergency-tree-service-jacksonville-nc",
    headline: "24/7 Emergency Response. We Answer.",
    description:
      "Fallen tree on your roof? Blocking your driveway? Downed trees and debris after a storm? We respond around the clock — no voicemail — and clean up after.",
    features: [
      "True 24/7 response — nights, weekends, holidays",
      "Fallen tree extraction from structures",
      "Debris removal and haul-away",
      "Hazard limb removal",
      "Storm damage documentation support",
    ],
    metaTitle: "Emergency Tree Service & Storm Cleanup Jacksonville NC | Godhans",
    metaDesc:
      `24/7 emergency tree service and storm cleanup in Jacksonville, NC. Call now: ${BUSINESS.phone}.`,
  },
  {
    id: "debris-hauling",
    name: "Debris Hauling",
    slug: "debris-hauling",
    href: "/debris-hauling-jacksonville-nc",
    headline: "Organic Debris, Gone. Trailer by Trailer.",
    description:
      "Trees, brush, and leaves only. Already cut it yourself and the pile got away from you? We load it and haul it — priced by the trailer, not by guesswork.",
    features: [
      "Trees, limbs, brush, and leaves — organic debris only",
      `${PRICING.debris.minimum} minimum, about ${PRICING.debris.perTrailer} per standard dump trailer`,
      "DIY piles that outgrew the truck you planned to use",
      "Burn-ban summers when the pile can't go anywhere",
      "Cleanup after a crew that cut cheap and left it",
    ],
    metaTitle: "Debris Hauling Jacksonville NC | Godhans Tree Company",
    metaDesc:
      `Organic debris hauling in Jacksonville, NC — trees, brush, and leaves. Priced by the trailer. Free estimates — ${BUSINESS.phone}.`,
  },
  {
    // Ship M: added so the footer services list and the homepage grid carry
    // the commercial page (residential was folded into the homepage).
    id: "commercial-tree-service",
    name: "Commercial Tree Service",
    slug: "commercial-tree-service",
    href: "/commercial-tree-service-jacksonville-nc",
    headline: "HOAs, Property Managers, Churches & Businesses.",
    description:
      "HOAs, property managers, apartment complexes, churches and businesses. COI for vendor onboarding, work scheduled around your hours.",
    features: [
      "Certificates of insurance for vendor onboarding",
      "Scheduled around business hours",
      "Hazard trees near parking and buildings",
      "Recurring maintenance agreements",
      "24/7 storm response for properties",
    ],
    metaTitle: "Commercial Tree Service Jacksonville NC | Godhans",
    metaDesc:
      `Commercial tree service in Jacksonville, NC for HOAs, property managers and businesses. Call ${BUSINESS.phone}.`,
  },
] as const;

export const SERVICE_CITIES = [
  { name: "Jacksonville", state: "NC", slug: "jacksonville-nc", primary: true },
  { name: "Maysville", state: "NC", slug: "maysville-nc", primary: false },
  { name: "Hubert", state: "NC", slug: "hubert-nc", primary: false },
  { name: "Richlands", state: "NC", slug: "richlands-nc", primary: false },
  { name: "Beulaville", state: "NC", slug: "beulaville-nc", primary: false },
  { name: "Swansboro", state: "NC", slug: "swansboro-nc", primary: false },
  { name: "Sneads Ferry", state: "NC", slug: "sneads-ferry-nc", primary: false },
  { name: "Holly Ridge", state: "NC", slug: "holly-ridge-nc", primary: false },
  { name: "Camp Lejeune", state: "NC", slug: "camp-lejeune-nc", primary: false },
  { name: "Surf City", state: "NC", slug: "surf-city-nc", primary: false },
] as const;

/**
 * Reviews as displayed on the site. `date` is the display string and there is
 * deliberately no machine-readable twin: these render as plain HTML with no
 * Review markup at all.
 *
 * Do not add Review, Rating or aggregateRating structured data here or in the
 * components. Google does not show star snippets for a business reviewing
 * itself on its own site, and the markup we did have earned a "Invalid object
 * type for field itemReviewed" error in Search Console for the trouble.
 */
export const REVIEWS = [
  {
    id: 1,
    name: "Scott M.",
    stars: 5,
    date: "May 2026",
    text: "Outstanding customer service. Impeccable knowledge and skill in his business. Great price and extremely professional service! Call them first!",
    source: "Google Review",
  },
  {
    id: 2,
    name: "Tristen B.",
    stars: 5,
    date: "May 2026",
    text: "Michael was very professional and upfront about the cost of a tree removal in my back yard. Also communicated when they would arrive and kept me updated throughout the job. Great experience overall.",
    source: "Google Review",
  },
  {
    id: 3,
    name: "R. Morgan",
    stars: 5,
    date: "May 2026",
    text: "I recently hired this tree removal service to remove 4 extremely large trees, and the experience exceeded my expectations. The team was professional, efficient, and left the property cleaner than they found it. Highly recommend.",
    source: "Google Review",
  },
] as const;


// Every value reads from BUSINESS. These were hard-coded strings ("13+",
// "3,500+", "5.0"), which made BUSINESS a second source for the same three
// facts and left "13+" to go stale on 1 January 2027.
export const TRUST_STATS = [
  { value: `${BUSINESS.yearsInBusiness}+`, label: "Years in Business" },
  { value: BUSINESS.jobsCompleted, label: "Jobs Completed" },
  { value: BUSINESS.reviewRating, label: "Google Rating" },
  { value: BUSINESS.hoursShort, label: "Emergency Response" },
] as const;

/**
 * SOURCES - external authorities the site quotes, one binding each.
 *
 * The NC DOI link existed only inside the old storm-cleanup page while three
 * other pages made claims derived from the same provision with no citation at
 * all. A URL that three pages depend on should not live in one page's JSX.
 *
 * Every entry here has been fetched and the quoted text confirmed against the
 * live page. Do not add one without doing that.
 */
export const SOURCES = {
  ncdoiHomeowners: {
    url: "https://www.ncdoi.gov/consumers/homeowners-insurance/faqs-about-homeowners-insurance",
    label: "North Carolina Department of Insurance, homeowners insurance FAQs",
    /** Verbatim, confirmed on the live page 2026-10-10. */
    quote:
      "The homeowners policy will pay reasonable expense, up to $500 for any one loss, for the removal of trees from your premises provided that the tree has damaged a structure or blocked the driveway.",
  },
  /**
   * The leaning-tree source. Added in Batch 2 for the claim that a tree which
   * GREW leaning is a different proposition from one that STARTED leaning.
   *
   * Note what the publication does and does not say, because the copy on
   * /leaning-tree-dangerous-after-storm is careful about it and should stay
   * careful: reaction wood means the risk "can be significantly reduced", NOT
   * that a long-leaning tree is categorically safe. And on soil upheaval the
   * publication's instruction is "high risk … inspected immediately by an
   * arborist" — recommending REMOVAL at that point is our practice, not theirs,
   * and is attributed to us in the copy.
   */
  ufifasTreeFailure: {
    url: "https://ask.ifas.ufl.edu/publication/EP507",
    label:
      "UF/IFAS Extension ENH1246/EP507 — Is my tree safe? Recognizing Conditions that Increase the Likelihood of Tree Failure",
    /** All verbatim, confirmed against the live publication 2026-10-10. */
    reactionWood:
      "If a tree is able to produce additional reaction wood to account for this imbalance, the risk associated with this defect can be significantly reduced.",
    compensating:
      "Trees with less severe, longer-persisting leans will have enlarged lower trunks (compression wood) to compensate for their unbalanced growth.",
    rapidLean:
      "Leans that have formed relatively rapidly (e.g., after a severe storm) are an indication of partial root failure and require immediate attention.",
    upheaval:
      "Trees that continue to increase their lean angle over a short period of time or begin to show signs of soil upheaving should be considered high risk and inspected immediately by an arborist.",
  },
  /**
   * ANSI A300 (Part 3)-2013, Supplemental Support Systems. Added in Batch 3,
   * resolving a note that had sat on /tree-cabling-bracing-jacksonville-nc
   * since the page was written: the owner-responsibility claim was in the copy
   * unsourced because nobody had read the clause text.
   *
   * READ THE SPLIT BEFORE EDITING THAT PAGE. The standard supports WHOSE job
   * scheduling is. It does NOT support an annual interval — it says
   * "periodically" and then, in an annex that states of itself that it is not
   * part of the standard, makes the timeframe depend on species, condition,
   * weather events, system type and materials. So:
   *   - "Scheduling inspections shall be the responsibility of the tree owner"
   *     is A300's and is cited as such.
   *   - "At least once a year" is OURS and must stay in our own voice.
   * Crediting the interval to A300 would be inventing the single thing the
   * standard deliberately declines to specify.
   *
   * EDITION. This is the 2013 Part 3. The 2023 consolidation moved supplemental
   * support systems into Clause 7 of A300-2023, which is paywalled and has NOT
   * been read — so the clause numbers here are 2013 numbers and must be
   * presented as such, never restated as 2023 Clause 7 subclauses.
   */
  ansiA300Part3_2013: {
    url: "https://west-chester.com/DocumentCenter/View/10140/A300-3",
    label: "ANSI A300 (Part 3)-2013, Supplemental Support Systems",
    /** Clause 33.4.2, verbatim. Confirmed against the standard text 2026-10-10. */
    schedulingClause:
      "Prior to installation, the owner or owner's agent shall be notified of the need for periodic inspection by an arborist of the supplemental support system's condition; position; cable tension; and the tree's structural integrity, see Annex C. Scheduling inspections shall be the responsibility of the tree owner.",
    /** Clause 39.1, verbatim. */
    inspectionClause:
      "Systems should be inspected periodically for wear, corrosion, degradation of hardware, and damage to the tree. The inspection should include the system's condition, position, cable tension, and the tree's structural integrity, see Annex C.",
    /** Annex C-2, verbatim — the reason no interval is credited to the standard. */
    annexTimeframes:
      "Appropriate timeframes for periodic inspections are based on the species and condition of the tree, weather events, the supplemental support system method and type, and the type and materials of components used.",
  },

  /* ---------------------------------------------------------------------
   * Neighbour tree law. Added in Batch 4 for
   * /neighbor-tree-problems-jacksonville-nc.
   *
   * READ THIS BEFORE EDITING THAT PAGE. It is the only page on the site that
   * makes legal statements, and the rule it is built under is strict: every
   * legal claim is tied to a North Carolina source — the General Statutes, NC
   * State Extension, the NC Department of Insurance, or an NC case-law summary
   * from a named NC firm. Anything that could not be sourced is stated as the
   * OWNER'S PRACTICE in his own voice and is not dressed as law. If you add a
   * claim there and cannot cite it from this list, write it as practice or
   * leave it out.
   * ------------------------------------------------------------------- */

  /** N.C. Gen. Stat. § 1-539.1, from the General Assembly's own site. */
  ncgsTreble: {
    url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_1/GS_1-539.1.html",
    label: "N.C. Gen. Stat. § 1-539.1 — Damages for unlawful cutting, removal or burning of timber",
    /** Subsection (a), verbatim. Confirmed against ncleg.gov 2026-10-10. */
    quote:
      "Any person, firm or corporation not being the bona fide owner thereof or agent of the owner who shall without the consent and permission of the bona fide owner enter upon the land of another and injure, cut or remove any valuable wood, timber, shrub or tree therefrom, shall be liable to the owner of said land for triple the value of such wood, timber, shrubs or trees so injured, cut or removed.",
  },

  /** NC State Extension's agricultural-law publication on tree-fall liability. */
  ncExtensionTreeFall: {
    url: "https://content.ces.ncsu.edu/tree-fall-liability-who-is-responsible-for-property-damage",
    label:
      "NC State Extension — Tree Fall Liability: Who Is Responsible for Property Damage? (Robert Andrew Branan, 2022)",
    /** Verbatim. */
    duty:
      "Under negligence theory, the landowner is under a duty to eliminate the reasonably foreseeable danger a tree may pose to adjoining property.",
    /** Verbatim — why "it was a hurricane" is not automatically a defence. */
    actsOfGod:
      "While normally 'acts of god' events – e.g. hurricanes – do not themselves assign liability",
    /** The NC case the publication cites. */
    caseCite: "Rowe v. McGee, 5 N.C. App. 60, 168 S.E.2d 77 (1969)",
  },

  /** An NC law firm's summary of the healthy-vs-defective distinction. */
  wardSmithFallenTree: {
    url: "https://www.wardandsmith.com/article/who-is-responsible-for-that-fallen-tree",
    label: "Ward and Smith, P.A. — Who Is Responsible for That Fallen Tree?",
    /** Both verbatim. */
    defective:
      "If the tree is dead, dying, rotten, diseased, or alive but obviously hazardous because it is leaning precariously toward another property, the owner of the property where the tree grows will most likely be liable for any damage caused by the tree if it falls on another's property.",
    healthy:
      "if a tree is alive, appears to be healthy, and is not leaning toward another's property, and the tree falls because of a hurricane (normally considered an 'Act of God'), then the owner of the lot from which the tree fell will probably not be liable.",
  },

  /** An NC firm on the self-help trimming rule, which Extension does not cover. */
  adkinsTrimming: {
    url: "https://lkn-law.com/2026/08/04/can-i-cut-my-neighbors-tree-limbs-north-carolina-neighbor-property-line-land-and-hoa-disputes-explained/",
    label: "Adkins Law PLLC (Huntersville, NC) — Can I Cut My Neighbor's Tree Limbs?",
    /** Verbatim. */
    quote:
      "A North Carolina property owner can generally trim the portion of a neighbor's branches that crosses onto the owner's property, but the trimming should stop at the property line.",
  },

  /** The Insurance Information Institute line the storm-cleanup page quotes. */
  iiiTreeFalls: {
    url: "https://www.iii.org/article/if-a-tree-falls-on-your-house-are-you-covered-2",
    label: "Insurance Information Institute — If a tree falls on your house, are you covered?",
    /** Verbatim. */
    quote: "You are insured no matter who owns the tree.",
  },
} as const;

/**
 * CITY_JOBS — one real, owner-supplied job per town, with the price the owner
 * actually charged.
 *
 * These are JOB HISTORY, not price bands, and the distinction matters the same
 * way it does for `stories.geneCircle`: a band is what we quote today, a job is
 * what one specific tree cost on one specific day. Never average them, never
 * present one as a rate, and never let a band edit drag one of these with it.
 *
 * They live here rather than in the page files for the ordinary reason — one
 * place to correct a figure — and because the city pages are the most likely
 * part of the site to be rebuilt wholesale.
 *
 * `treeCount` is deliberately absent on Hubert. The owner described "pine
 * trees" and gave no number; inventing one to make the sentence read better
 * would be exactly the kind of invention the specificity rule forbids.
 */
export const CITY_JOBS = {
  hollyRidge: {
    price: "$2,800",
    date: "August 6, 2026",
    summary:
      "a 24 inch, 60 foot pine overhanging the corner of a house — cut, hauled, and the stump ground out",
  },
  maysville: {
    price: "$6,000",
    summary:
      "a very large pine beside a metal garage with a septic field we could not drive over — climbed and removed",
  },
  beulaville: {
    price: "$3,500",
    date: "October 2, 2020",
    summary:
      "a tree through a barn roof after a thunderstorm — craned out of the building, then the rest of the tree removed",
  },
  surfCity: {
    price: "$2,200",
    summary:
      "an oak carrying heavy heartwood rot about a mile from the ocean — cut down and removed",
  },
  hubert: {
    price: "$4,500",
    summary:
      "climbing and removing pine trees off Sand Ridge Road, near a back gate of Camp Lejeune",
  },
} as const;

/**
 * EQUIPMENT - machine specs, single source.
 *
 * Why this exists: the spider lift's reach was stated two different ways on two
 * different sets of pages. Five places said "50+ feet" (including the spider
 * lift page's own quick answer and FAQ, i.e. the page that owns the spec) while
 * four said 90 feet - among them the itemised emergency invoices, which bill a
 * "90 ft spider lift" at $145/hr, and the cost page's "most bucket trucks only
 * reach 60-70 feet where we run a 90 foot lift". The understated figure made
 * the machine read as WORSE than the bucket truck it replaces.
 *
 * Figures below are the owner's ruling, and they are three different numbers
 * that a spec sheet keeps separate:
 *   - platformHeight: how high the basket goes.
 *   - workingHeight:  platform height plus a working person's reach, which is
 *                     the number that decides whether a top can be reached.
 *   - horizontalOutreach: how far out from the chassis it will reach, which is
 *                     what actually decides a backyard job and had appeared
 *                     nowhere on the site at all.
 * Never collapse them into one "reach" figure, and never write "50+ feet" again.
 */
export const EQUIPMENT = {
  spiderLift: {
    platformHeight: "90 ft",
    workingHeight: "95–96 ft",
    horizontalOutreach: "50 ft",
    /** Collapsed track width. Fits a standard 4 ft gate with room to spare. */
    collapsedWidth: "about 36 inches",
    gate: "standard 4-foot gate",
  },
  /**
   * The machine the spider lift is being compared against. This range is used
   * on three pages and is NOT sourced - see the note in the batch-1 report.
   * Do not soften or delete it without the owner; it is his figure.
   */
  bucketTruck: {
    weight: "25,000–40,000 lbs",
    typicalReach: "60–70 feet",
  },
} as const;