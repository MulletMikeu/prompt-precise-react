import { Head as Helmet } from 'vite-react-ssg';
import { BUSINESS, ENTITY_STATEMENT } from "../data/siteData";
import HomeHero from "../components/HomeHero";
import HomeLocal from "../components/HomeLocal";
import ServicesSection from "../components/ServicesSection";
import TrustSection from "../components/TrustSection";
import ReviewsSection from "../components/ReviewsSection";
import ServiceAreaSection from "../components/ServiceAreaSection";
import CTABanner from "../components/CTABanner";
import CommunityCaution from "../components/CommunityCaution";

/**
 * Homepage, rebuilt in Ship L (2026-11-21): photo hero + two-step estimate form.
 * The trust banner that followed the hero was removed in the v3 polish; its
 * lead claim (jobs completed) is now the first line of the form card.
 *
 * Pricing and the FAQ were taken OFF this page on the owner's ruling. The
 * comparison table (HeroCompare), the price paragraph (homepageCopy.ts), the
 * cost-breakdown link, the financing band and the two-question FAQ with its
 * FAQPage JSON-LD are no longer rendered here. Pricing lives on
 * /tree-removal-cost-north-carolina and the service pages; FAQ answers live on
 * the service pages. HeroCompare.tsx and homepageCopy.ts are left in the repo —
 * PROSE is still read by /contact, /services, /residential-… and /terms.
 *
 * Ship M (2026-11-21): the Jacksonville hub's local content now renders here
 * (<HomeLocal/>, between the intro and the service cards) and the hub 301s to
 * "/", as does the retired residential page. The "★" left the description.
 *
 * TITLE: switched to the playbook format on 2026-12-10 (note below). DESC
 * dropped its price floor; every
 * figure in it is interpolated from BUSINESS, never typed.
 */
/* 2026-12-10, owner-approved ("do these"): playbook D04-6 format
   `<Category> in <City>, <ST> | <Brand>`, 55 chars. Replaces the Ship I title
   "Tree Service Jacksonville NC | Veteran-Owned | Godhans". D04-2 baseline (GSC,
   2026-06-10..12-08): tree service jacksonville nc 18.3 · tree removal
   jacksonville nc 15.8 · tree trimming jacksonville nc 8.3 · godhans 2.5.
   Re-check positions ~4 weeks after deploy; logged in godhans-shared ships. */
const TITLE = "Tree Service in Jacksonville, NC | Godhans Tree Company";
const DESC = `Veteran-owned tree service in Jacksonville, NC. ${BUSINESS.jobsCompleted} jobs in ${BUSINESS.county} since ${BUSINESS.founded}, rated ${BUSINESS.reviewRating} on ${BUSINESS.reviewCount} Google reviews. Open ${BUSINESS.hoursShort} — free estimates.`;

/** One string, so SSR emits one text node (no <!-- --> splits) — no prices. */
const INTRO = `${ENTITY_STATEMENT} Veteran-owned, with our own crew and a 90-ft spider lift for the trees others can't reach.`;

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <link rel="canonical" href="https://godhans.com/" />
        {/* Preloads for this page (the hero AVIF srcset and Barlow Condensed
            800 for the H1) are deliberately NOT declared here: helmet does not
            dedupe rel="preload" and vite-react-ssg renders each page twice, so
            a preload in this Helmet ships twice. They are added once, by the
            onPageRendered hook in vite.config.ts. */}
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESC} />
        <meta property="og:url" content="https://godhans.com/" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESC} />
      </Helmet>

      <main id="main-content">
        <HomeHero />
        {/* The owner-approved entity statement (D05-11 "homepage intro"),
            directly under the hero + form, ahead of the service cards. */}
        <section className="home-intro" aria-label="About Godhans Tree Company">
          <div className="container-brand">
            <p className="home-intro-text">{INTRO}</p>
          </div>
        </section>
        {/* Playbook D04-5 order: hero + form, then services, then proof.
            The Ship M local content stays on the page, below the reviews. */}
        <ServicesSection />
        <ReviewsSection />
        <HomeLocal />
        {/* Ship P: after the local section, well below the hero and its form. */}
        <section style={{ background: "#0A0A0A" }} className="pb-12">
          <div className="container-brand">
            <CommunityCaution className="max-w-3xl" />
          </div>
        </section>
        <ServiceAreaSection />
        <TrustSection />
        <CTABanner />
      </main>
    </>
  );
}
