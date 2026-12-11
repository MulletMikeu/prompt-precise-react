import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { BUSINESS } from "../data/siteData";
import { trackEvent } from "../lib/analytics";

/**
 * Sticky mobile call bar, every page (playbook D02-8).
 *
 * - Two buttons only: Call (tel:) and the quote. On "/" the quote button jumps
 *   to the hero form (#estimate); everywhere else it opens /contact.
 * - Mobile and tablet only (lg:hidden): on desktop the header's phone and
 *   "Free Estimate" stay visible.
 * - Hides while any form field has focus, so it never covers what the visitor
 *   is typing. The page's scroll-padding-bottom (index.css) keeps any focused
 *   link or button clear of it (WCAG 2.4.11).
 * - Static markup: it renders in the prerendered HTML, so it works with no JS.
 *   JS only adds the hide-on-focus behaviour and the call_click event.
 */
export default function StickyCallBar() {
  const { pathname } = useLocation();
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const isField = (el: EventTarget | null) =>
      el instanceof HTMLElement && el.matches("input, select, textarea");
    // WCAG 2.4.11 is handled by CSS, not here: html scroll-padding-bottom
    // (index.css) makes the browser's own focus scrolling stop with the item
    // clear of this bar. Form fields: the bar hides while they have focus.
    const onIn = (e: FocusEvent) => setTyping(isField(e.target));
    const onOut = () => setTyping(isField(document.activeElement));
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, []);

  const onHome = pathname === "/";

  return (
    <div
      className="sticky-call-bar lg:hidden"
      data-hidden={typing ? "true" : undefined}
      aria-hidden={typing ? true : undefined}
    >
      <a
        href={BUSINESS.phoneHref}
        className="sticky-call-bar__btn sticky-call-bar__call"
        tabIndex={typing ? -1 : undefined}
        onClick={() => trackEvent("call_click", { placement: "sticky" })}
      >
        Call {BUSINESS.phone}
      </a>
      {onHome ? (
        <a
          href="#estimate"
          className="sticky-call-bar__btn sticky-call-bar__quote"
          tabIndex={typing ? -1 : undefined}
        >
          Start your free quote
        </a>
      ) : (
        <Link
          to="/contact"
          className="sticky-call-bar__btn sticky-call-bar__quote"
          tabIndex={typing ? -1 : undefined}
        >
          Start your free quote
        </Link>
      )}
    </div>
  );
}
