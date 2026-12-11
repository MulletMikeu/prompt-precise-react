import { Link } from "react-router-dom";
import { BUSINESS, SERVICES } from "../data/siteData";

/**
 * Footer per playbook D04-8 / D08 (2026-12-10 rework): it carries only what
 * helps on every page.
 *   - NAP, hours, email and the two social profiles (contact channels).
 *   - The service pages (hubs) + the spider-lift page.
 *   - ONE plain-text service-area line: no town list, no town links (D84 3).
 *     Town pages are linked from the homepage service-area section and
 *     /service-area, where the link is earned.
 *   - Quote actions: free estimate + the owner-approved free annual
 *     inspection (Ship P, 2026-11-23).
 *   - Legal: privacy, terms, accessibility statement (D73). No sitemap.xml
 *     link: the sitemap is for crawlers and is declared in robots.txt.
 * The old "Quick Links" column repeated the header menu on every page and was
 * removed. Its one unique link, /tree-talk, is now linked from /blog.
 * Every link is >= 44px tall (D02-7).
 */
const linkClass = "inline-flex items-center min-h-[44px] text-sm";

export default function Footer() {
  // Build-time constant, not `new Date()` — see the `define` note in vite.config.ts.
  const year = __BUILD_YEAR__;
  return (
    <footer style={{ background: "#080808" }}>
      <div className="container-brand py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          <div>
            <Link to="/" className="inline-flex items-center gap-3 mb-6 min-h-[44px]">
              {/* CSS-drawn "G" + {" "} between the spans: see the note in Navbar.tsx. */}
              <div className="w-9 h-9 flex items-center justify-center font-bold text-white before:content-['G']" style={{ background: "var(--red)" }} aria-hidden="true" />
              <div className="leading-none">
                <span className="block font-bold text-white uppercase" style={{ fontSize: "1.15rem" }}>Godhans</span>{" "}
                <span className="block text-xs tracking-widest uppercase" style={{ color: "#888888" }}>Tree Company</span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed mb-4" style={{ color: "#888888" }}>
              Veteran-owned tree service in Jacksonville, NC. Fully insured, bondable, and available 24/7.
            </p>
            <p className="text-sm mb-1" style={{ color: "#888888" }}>{BUSINESS.address.full}</p>
            <ul className="list-none m-0 p-0">
              <li>
                <a href={BUSINESS.phoneHref} className="inline-flex items-center min-h-[44px] font-bold" style={{ color: "var(--red-text)" }}>{BUSINESS.phone}</a>
              </li>
              <li>
                <a href={BUSINESS.emailHref} className={linkClass} style={{ color: "#888888" }}>{BUSINESS.email}</a>
              </li>
            </ul>
            <div className="flex gap-4">
              <a href={BUSINESS.social.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-[44px] text-xs uppercase tracking-widest" style={{ color: "#888888" }}>Facebook</a>
              <a href={BUSINESS.social.youtube} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-[44px] text-xs uppercase tracking-widest" style={{ color: "#888888" }}>YouTube</a>
            </div>
          </div>

          {/* Footer column headings are <h2>: the footer is a sibling of <main>,
              so an <h3> would skip a level on /404. Size is set inline. */}
          <div>
            <h2 className="font-bold uppercase text-white mb-4" style={{ fontSize: "0.8rem", letterSpacing: "0.12em" }}>Our Services</h2>
            <ul className="list-none m-0 p-0 flex flex-col">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link to={s.href} className={linkClass} style={{ color: "#888888" }}>{s.name}</Link>
                </li>
              ))}
              <li>
                <Link to="/spider-lift-tree-removal-jacksonville-nc" className={linkClass} style={{ color: "#888888" }}>Spider Lift Tree Removal</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-bold uppercase text-white mb-4" style={{ fontSize: "0.8rem", letterSpacing: "0.12em" }}>Service Area</h2>
            <p className="text-sm mb-6" style={{ color: "#888888" }}>
              Serving Jacksonville and nearby towns across {BUSINESS.county}.
            </p>
            <div className="p-4 mb-6" style={{ border: "1px solid #1A1A1A", background: "#0A0A0A" }}>
              <p className="font-bold uppercase text-white mb-1" style={{ fontSize: "0.8rem" }}>Hours</p>
              <p className="text-sm" style={{ color: "var(--red-text)" }}>Open 24 Hours</p>
              <p className="text-xs mt-1" style={{ color: "#888888" }}>7 Days a Week</p>
            </div>
            <ul className="list-none m-0 p-0 flex flex-col">
              <li>
                <Link to="/contact" className={linkClass} style={{ color: "var(--red-text)" }}>Get a free estimate</Link>
              </li>
              {/* Ship P: standing offer, owner-approved 2026-11-23. */}
              <li>
                <a href="/#estimate" className={linkClass} style={{ color: "var(--red-text)" }}>Book a free annual tree inspection</a>
              </li>
            </ul>
          </div>

        </div>
      </div>
      <div style={{ borderTop: "1px solid #141414" }}>
        <div className="container-brand py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs" style={{ color: "#888888" }}>© {year} Godhans Tree Company. All Rights Reserved.</p>
          <div className="flex flex-wrap gap-x-6">
            <Link to="/privacy-policy" className="inline-flex items-center min-h-[44px] text-xs" style={{ color: "#888888" }}>Privacy Policy</Link>
            <Link to="/terms-of-service" className="inline-flex items-center min-h-[44px] text-xs" style={{ color: "#888888" }}>Terms of Service</Link>
            <Link to="/accessibility" className="inline-flex items-center min-h-[44px] text-xs" style={{ color: "#888888" }}>Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
