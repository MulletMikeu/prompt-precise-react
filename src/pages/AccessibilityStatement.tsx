import { Head as Helmet } from "vite-react-ssg";
import { BUSINESS } from "../data/siteData";

/**
 * Accessibility statement (playbook D73, D77: names WCAG 2.2 AA; linked from
 * the footer per D04-8). Written as a goal and a promise to help, never as a
 * claim of full conformance: no audit has certified the site, so the page
 * must not say it "complies" or "is fully accessible".
 * OWNER REVIEW NEEDED before ship (legal/compliance wording, RULESET II-2).
 */
const TITLE = "Accessibility | Godhans Tree Company";
const DESC = "Godhans Tree Company's accessibility goal for godhans.com (WCAG 2.2 Level AA) and how to reach us if any part of the site is hard to use.";
const CANONICAL = "https://godhans.com/accessibility";
const UPDATED = "December 10, 2026";

export default function AccessibilityStatement() {
  return (
    <>
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <link rel="canonical" href={CANONICAL} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESC} />
        <meta property="og:url" content={CANONICAL} />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESC} />
      </Helmet>

      <main id="main-content" className="pt-20">
        <section className="py-20" style={{ background: "#111111" }}>
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="font-body text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "var(--red-text)", letterSpacing: "0.12em" }}>Legal</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Accessibility</h1>
            <p className="text-lg leading-relaxed" style={{ color: "#C8C8C2" }}>
              We want everyone to be able to use this website, including people who use a screen reader, a keyboard, voice control or zoom. Last updated {UPDATED}.
            </p>
          </div>
        </section>

        <section className="py-16" style={{ background: "#0A0A0A" }}>
          <div className="max-w-4xl mx-auto px-6 lg:px-8 flex flex-col gap-10" style={{ color: "#C8C8C2" }}>
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Our goal</h2>
              <p className="text-base leading-relaxed">
                We build and check godhans.com against the Web Content Accessibility Guidelines (WCAG) 2.2, Level AA. That means readable text and colour contrast, pages that work with a keyboard alone, labels on every form field, and buttons large enough to tap. We test with automated tools and by hand when we change the site.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">If something is hard to use</h2>
              <p className="text-base leading-relaxed">
                If any part of this site doesn't work for you, tell us and we'll help you another way and fix the page. Call <a href={BUSINESS.phoneHref} className="font-semibold underline" style={{ color: "var(--red-text)" }}>{BUSINESS.phone}</a> any time, 24 hours a day, or email <a href={BUSINESS.emailHref} className="font-semibold underline" style={{ color: "var(--red-text)" }}>{BUSINESS.email}</a>. You can always get a free estimate by phone instead of using the online form.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
