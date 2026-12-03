"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  BROCHURE_URL,
  aboutSlides,
  categories,
  companies,
  keyFacts,
  SOURCE,
  whatWeDo,
  type Company,
} from "./data";
import { FactIcon } from "./FactIcons";
import { StageMark } from "./StageMark";
import "./c2.css";

function MarkLayers({ count = 10 }: { count?: number }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => {
        const t = i / (count - 1);
        const z = -3.83 + t * 7.66;
        const brightness = 0.6 + t * 0.4;
        return (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={i}
            className="layer"
            src="/sites/c2group/images/c2-mark.png"
            alt=""
            style={{
              transform: `translateZ(${z}px)`,
              filter: `brightness(${brightness.toFixed(3)})`,
            }}
          />
        );
      })}
    </>
  );
}

export function C2HomePage() {
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [askOpen, setAskOpen] = useState(false);
  const [factIndex, setFactIndex] = useState(0);
  const [wwdIndex, setWwdIndex] = useState(0);
  const [cat, setCat] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selected, setSelected] = useState<Company | null>(null);
  const [aboutIndex, setAboutIndex] = useState(0);
  const [aboutHold, setAboutHold] = useState(false);
  const [loc, setLoc] = useState(0);
  const [branch, setBranch] = useState(0);
  const [partnerOpen, setPartnerOpen] = useState(false);
  const [newsletterOpen, setNewsletterOpen] = useState(false);
  const [partnerDone, setPartnerDone] = useState(false);
  const [newsletterDone, setNewsletterDone] = useState(false);
  const [brochureOpen, setBrochureOpen] = useState(false);
  const [brochurePct, setBrochurePct] = useState(0);
  const [brochureDone, setBrochureDone] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const brochureTimer = useRef<number | null>(null);

  const filtered = useMemo(
    () => (cat ? companies.filter((c) => c.cat === cat) : companies),
    [cat],
  );

  useEffect(() => {
    const onScroll = () => {
      const hero = heroRef.current;
      if (!hero) return;
      const bottom = hero.getBoundingClientRect().bottom;
      setSolid(bottom < 120);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (aboutHold) return;
    const id = window.setInterval(() => {
      setAboutIndex((i) => (i + 1) % aboutSlides.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [aboutHold, aboutIndex]);

  useEffect(() => {
    document.body.style.overflow = menuOpen || filtersOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, filtersOpen]);

  const startBrochure = () => {
    setBrochureOpen(true);
    setBrochureDone(false);
    setBrochurePct(0);
    if (brochureTimer.current) window.clearInterval(brochureTimer.current);
    brochureTimer.current = window.setInterval(() => {
      setBrochurePct((p) => {
        if (p >= 100) {
          if (brochureTimer.current) window.clearInterval(brochureTimer.current);
          setBrochureDone(true);
          const a = document.createElement("a");
          a.href = BROCHURE_URL;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.click();
          return 100;
        }
        return p + 8;
      });
    }, 80);
  };

  const cancelBrochure = () => {
    if (brochureTimer.current) window.clearInterval(brochureTimer.current);
    setBrochureOpen(false);
    setBrochurePct(0);
    setBrochureDone(false);
  };

  const logoSrc = solid
    ? "/sites/c2group/images/c2-logo.png"
    : "/sites/c2group/images/c2-logo-white.png";

  const selectCompany = (company: Company, order: number) => {
    setSelected(company);
    const det = document.querySelector(".ac-det") as HTMLElement | null;
    if (det) det.style.order = String(Math.floor(order / 4) * 4 + 3);
  };

  return (
    <div id="top" className="c2-page">
      <div className="cur-anchor" aria-hidden="true">
        <div className="cur3d">
          <div className="cur-in">
            <div className="mini-o">
              <MarkLayers />
            </div>
          </div>
        </div>
      </div>

      <div
        ref={heroRef}
        className="hero-wrap"
        style={{
          position: "relative",
          zIndex: 60,
          width: "98%",
          margin: "0 auto",
          minHeight: 696,
          boxSizing: "border-box",
          overflow: "visible",
          borderRadius: 40,
          backgroundColor: "#262E39",
        }}
      >
        <div className="hbg" aria-hidden="true">
          <div className="hshade" />
        </div>
        <div className="hdr-sp" aria-hidden="true" style={{ height: 104 }} />

        <header className={`hdr${solid ? " solid" : ""}`}>
          <a href="#top" aria-label="C2 Technologies Group – home" className="brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoSrc}
              width={940}
              height={457}
              alt="C2 Technologies Group"
            />
          </a>
          <nav aria-label="Main" className="glass">
            <a className="nav-link active" href="#top" aria-current="page">
              Home
            </a>
            <a className="nav-link" href="#all-companies">
              Our Companies
            </a>
            <a className="nav-link" href={SOURCE.team}>
              Our Team
            </a>
            <a className="nav-link" href={SOURCE.cv}>
              Submit Your CV
            </a>
            <a className="nav-link" href={SOURCE.contact}>
              Contact Us
            </a>
          </nav>
          <div className="chat-wrap">
            <button
              type="button"
              className="chat-btn"
              aria-label="Ask Caiden, open chat"
              aria-expanded={askOpen}
              aria-controls="ask-panel"
              onClick={() => setAskOpen(true)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/sites/c2group/images/caiden-avatar.png"
                width={40}
                height={40}
                alt=""
              />
              <span className="chat-txt">Ask Caiden</span>
            </button>
            <button
              type="button"
              className={`mbtn${menuOpen ? " open" : ""}`}
              aria-label="Menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <i />
              <i />
              <i />
            </button>
          </div>
        </header>

        <div
          className={`mp-bd${menuOpen ? " open" : ""}`}
          onClick={() => setMenuOpen(false)}
        />
        <nav
          id="mobile-menu"
          className={`mpanel${menuOpen ? " open" : ""}`}
          aria-label="Mobile"
        >
          <button
            type="button"
            className="mp-x"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <p className="ac-eye">Menu</p>
          <a className="active" aria-current="page" href="#top" onClick={() => setMenuOpen(false)}>
            Home
          </a>
          <a href="#all-companies" onClick={() => setMenuOpen(false)}>
            Our Companies
          </a>
          <a href={SOURCE.team}>Our Team</a>
          <a href={SOURCE.cv}>Submit Your CV</a>
          <a href={SOURCE.contact}>Contact Us</a>
        </nav>

        <aside
          id="ask-panel"
          className={`askp${askOpen ? " open" : ""}`}
          role="dialog"
          aria-label="Chat with Caiden"
        >
          <div className="askp-main">
            <button
              type="button"
              className="askp-x"
              aria-label="Close chat"
              onClick={() => setAskOpen(false)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
            <div className="askp-frame">
              {askOpen ? (
                <iframe
                  title="Caiden chat"
                  src={SOURCE.chat}
                  allow="clipboard-write; microphone"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              ) : null}
            </div>
          </div>
        </aside>

        <main id="content" className="c2-main" tabIndex={-1}>
          <section
            id="home"
            className="home-only"
            style={{
              position: "relative",
              zIndex: 1,
              maxWidth: 1280,
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "56px 32px 40px",
            }}
          >
            <div
              className="copy"
              style={{
                maxWidth: 780,
                margin: "0 auto",
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 24,
              }}
            >
              <h1
                className="rise"
                style={{
                  animationDelay: "0.1s",
                  margin: 0,
                  maxWidth: 520,
                  fontSize: "clamp(24px, 2.7vw, 38px)",
                  fontWeight: 800,
                  lineHeight: 1.3,
                  letterSpacing: "-0.01em",
                  textTransform: "uppercase",
                  color: "#FFFFFF",
                }}
              >
                We back the businesses that move South Africa
              </h1>
              <div
                className="lead rise"
                style={{ animationDelay: "0.25s" }}
                tabIndex={0}
                aria-label="About C2 Technologies Group"
              >
                <p className="lead-full">
                  C2 Technologies Group brings technology, software and internet
                  expertise to the motor industry and beyond. Our portfolio spans
                  more than thirty companies, from auctions and marketing to
                  motorcycles and microdots.
                </p>
              </div>
              <div
                className="rise c2-stats"
                style={{
                  animationDelay: "0.4s",
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  alignItems: "stretch",
                  gap: "24px 0",
                  marginTop: 16,
                }}
              >
                <div style={{ paddingRight: 28 }}>
                  <div
                    style={{
                      minWidth: "3.4ch",
                      fontVariantNumeric: "tabular-nums",
                      fontSize: 36,
                      fontWeight: 800,
                      lineHeight: 1.1,
                      color: "#4FC3F2",
                    }}
                  >
                    30+
                  </div>
                  <div
                    style={{
                      marginTop: 4,
                      fontSize: 12,
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "rgba(255,255,255,0.7)",
                    }}
                  >
                    Companies
                  </div>
                </div>
                <div style={{ position: "relative", padding: "0 28px" }}>
                  <span className="vline" style={{ animationDelay: "1s" }} />
                  <div
                    style={{
                      minWidth: "5.4ch",
                      fontVariantNumeric: "tabular-nums",
                      fontSize: 36,
                      fontWeight: 800,
                      lineHeight: 1.1,
                      color: "#4FC3F2",
                    }}
                  >
                    1000+
                  </div>
                  <div
                    style={{
                      marginTop: 4,
                      fontSize: 12,
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "rgba(255,255,255,0.7)",
                    }}
                  >
                    People
                  </div>
                </div>
                <div style={{ position: "relative", paddingLeft: 28 }}>
                  <span className="vline" style={{ animationDelay: "1.15s" }} />
                  <div
                    style={{
                      fontSize: 36,
                      fontWeight: 800,
                      lineHeight: 1.1,
                      color: "#4FC3F2",
                    }}
                  >
                    1
                  </div>
                  <div
                    style={{
                      marginTop: 4,
                      fontSize: 12,
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "rgba(255,255,255,0.7)",
                    }}
                  >
                    Shared vision
                  </div>
                </div>
              </div>
            </div>
          </section>
          <StageMark />
        </main>

        <nav className={`rail${solid ? " solid" : ""}`} aria-label="Quick navigation">
          <button
            type="button"
            className="rail-a a2"
            aria-label="Partner with us"
            aria-haspopup="dialog"
            aria-expanded={partnerOpen}
            aria-controls="pt-card"
            onClick={() => {
              setPartnerOpen((v) => !v);
              setNewsletterOpen(false);
            }}
          >
            <svg className="rail-ico" viewBox="0 0 24 24" aria-hidden="true">
              <path d="m11 17 2 2a1 1 0 1 0 3-3" />
              <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
              <path d="m21 3 1 11h-2" />
              <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
              <path d="M3 4h8" />
            </svg>
            <span className="rail-cap">Partner with us</span>
          </button>
          <div
            className={`nlp ptp${partnerOpen ? " open" : ""}${partnerDone ? " done" : ""}`}
            id="pt-card"
            role="dialog"
            aria-label="Partner with us"
          >
            <button
              type="button"
              className="nlx"
              aria-label="Close"
              onClick={() => setPartnerOpen(false)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
            <svg className="nl-ic" viewBox="0 0 24 24" aria-hidden="true">
              <path d="m11 17 2 2a1 1 0 1 0 3-3" />
              <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
              <path d="m21 3 1 11h-2" />
              <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
              <path d="M3 4h8" />
            </svg>
            <h3>Partner with us</h3>
            <p className="nl-sub">Tell us about your business and we&apos;ll be in touch.</p>
            <form
              className="nl-form"
              onSubmit={(e) => {
                e.preventDefault();
                setPartnerDone(true);
              }}
            >
              <div className="fld">
                <label htmlFor="pt-name">
                  Full name<b aria-hidden="true">*</b>
                </label>
                <input id="pt-name" name="name" type="text" required autoComplete="name" placeholder="Jane Smith" />
              </div>
              <div className="fld">
                <label htmlFor="pt-email">
                  Email<b aria-hidden="true">*</b>
                </label>
                <input id="pt-email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" />
              </div>
              <div className="fld">
                <label htmlFor="pt-tel">
                  Tel number<b aria-hidden="true">*</b>
                </label>
                <input id="pt-tel" name="tel" type="tel" required autoComplete="tel" placeholder="+27 11 000 0000" />
              </div>
              <div className="fld">
                <label htmlFor="pt-biz">
                  Business name<b aria-hidden="true">*</b>
                </label>
                <input id="pt-biz" name="business" type="text" required autoComplete="organization" placeholder="Your company" />
              </div>
              <div className="fld">
                <label htmlFor="pt-loc">
                  Location<b aria-hidden="true">*</b>
                </label>
                <input id="pt-loc" name="location" type="text" required autoComplete="address-level2" placeholder="City, country" />
              </div>
              <button type="submit" className="nl-btn">
                Submit
              </button>
            </form>
            <p className="nl-ok">
              Thank you. We&apos;ve received your details and will be in touch shortly.
            </p>
          </div>
        </nav>

        <aside className="social" aria-label="Quick links">
          <a
            className={`soc${solid ? " solid" : ""}`}
            href={SOURCE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow us on LinkedIn (opens in a new tab)"
          >
            <span className="soc-label">Follow us on LinkedIn</span>
            <span className="soc-ico">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <path d="M8 10v7M8 7v.01M12 17v-7M12 13c0-2 1.2-3 2.8-3s2.2 1 2.2 3v4" />
              </svg>
            </span>
          </a>
          <div className={`nlw${newsletterOpen ? " open" : ""}`}>
            <button
              type="button"
              className={`soc${solid ? " solid" : ""}`}
              aria-label="Subscribe to newsletter"
              aria-haspopup="dialog"
              aria-expanded={newsletterOpen}
              aria-controls="nl-card"
              onClick={() => {
                setNewsletterOpen((v) => !v);
                setPartnerOpen(false);
              }}
            >
              <span className="soc-label">Subscribe to newsletter</span>
              <span className="soc-ico">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 7l9 6 9-6" />
                </svg>
              </span>
            </button>
            <div
              className={`nlp${newsletterOpen ? " open" : ""}${newsletterDone ? " done" : ""}`}
              id="nl-card"
              role="dialog"
              aria-label="Newsletter sign up"
            >
              <button
                type="button"
                className="nlx"
                aria-label="Close"
                onClick={() => setNewsletterOpen(false)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
              <svg className="nl-ic" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 12V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2h8" />
                <path d="M3 7l8 6 8-6" />
                <path d="M19 15v6M16.4 16.5l5.2 3M16.4 19.5l5.2-3" />
              </svg>
              <h3>Sign up to receive our monthly newsletter</h3>
              <p className="nl-sub">Don&apos;t miss new updates on your email</p>
              <form
                className="nl-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  setNewsletterDone(true);
                }}
              >
                <label htmlFor="nl-email">
                  Email<b aria-hidden="true">*</b>
                </label>
                <input
                  id="nl-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@company.com"
                />
                <button type="submit" className="nl-btn">
                  Subscribe
                </button>
              </form>
              <p className="nl-ok">
                Thank you for subscribing. We&apos;ll keep you updated with our monthly
                newsletter.
              </p>
            </div>
          </div>
          <div className="bnw">
            <button
              type="button"
              className={`soc vert${solid ? " solid" : ""}`}
              aria-label="Download the C2 Group brochure"
              onClick={startBrochure}
            >
              <span className="soc-ico">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" />
                  <path d="M14 3v5h5M12 11v6M9.5 14.5L12 17l2.5-2.5" />
                </svg>
              </span>
              <span className="soc-label" aria-hidden="true">
                Brochure
              </span>
            </button>
            <div
              className={`bdp${brochureOpen ? " open" : ""}${brochureDone ? " done" : ""}`}
              role="status"
              aria-live="polite"
            >
              <div className="bd-r">
                <span className="bd-ic">
                  <svg className="i-file" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" />
                    <path d="M14 3v5h5M12 11v6M9.5 14.5L12 17l2.5-2.5" />
                  </svg>
                  <svg className="i-ok" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                <div className="bd-t">
                  <p className="bd-n">C2 Group Brochure</p>
                  <p className="bd-s">PDF document</p>
                </div>
                <span className="bd-pc">{brochurePct}%</span>
              </div>
              <div
                className="bd-bar"
                role="progressbar"
                aria-label="Brochure download progress"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={brochurePct}
              >
                <span className="bd-fill" style={{ width: `${brochurePct}%` }} />
              </div>
              <div className="bd-f">
                <p className="bd-m">{brochureDone ? "Download complete" : "Downloading…"}</p>
                <button type="button" className="bd-b" onClick={cancelBrochure}>
                  {brochureDone ? "Close" : "Cancel"}
                </button>
              </div>
            </div>
          </div>
        </aside>
      </div>

      <section
        id="our-companies"
        className="home-only"
        style={{
          position: "relative",
          zIndex: 0,
          width: "98%",
          boxSizing: "border-box",
          background: "#F5F5F5",
          margin: "-40px auto 0",
          padding: "88px 0 32px",
          borderRadius: "0 0 40px 40px",
        }}
      >
        <div className="co-grid">
          <div className="co-left">
            <h2
              style={{
                margin: 0,
                maxWidth: 900,
                textAlign: "left",
                fontSize: 17,
                lineHeight: 1.3,
                fontWeight: 300,
                color: "#58595A",
              }}
            >
              <strong
                style={{
                  fontWeight: 700,
                  display: "block",
                  fontSize: 24,
                  color: "#000000",
                }}
              >
                30 specialist businesses.
              </strong>
              30+ years of industry experience.
            </h2>
            <div className="marquee">
              <div className="track">
                {[0, 1].map((set) => (
                  <div
                    key={set}
                    className="set"
                    aria-hidden={set === 1 ? true : undefined}
                  >
                    {companies.map((c) => (
                      <a
                        key={`${set}-${c.name}`}
                        className="slot"
                        href={c.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={set === 0 ? `Visit ${c.name} website` : undefined}
                        tabIndex={set === 1 ? -1 : undefined}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={c.logo} alt={set === 0 ? c.name : ""} />
                      </a>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="intro"
        className="intro home-only"
        style={{
          width: "100%",
          boxSizing: "border-box",
          background: "#FFFFFF",
          padding: "64px 0 0",
        }}
      >
        <div
          style={{
            maxWidth: 1160,
            margin: "0 auto",
            boxSizing: "border-box",
            padding: "0 32px",
          }}
        >
          <p className="intro-p">
            C2 Technologies Group provides a bouquet of services and IT platforms to
            businesses, particularly within the motor industry. To that end, we are
            always re-writing, enhancing and initiating platforms to enhance our IP
            and competitive position.
          </p>
        </div>
      </section>

      <section
        id="what-we-do"
        className="home-only"
        style={{
          overflowX: "clip",
          width: "100%",
          boxSizing: "border-box",
          background: "#FFFFFF",
          padding: "72px 0",
        }}
      >
        <div
          style={{
            maxWidth: 1160,
            margin: "0 auto",
            boxSizing: "border-box",
            padding: "0 32px",
          }}
        >
          <div style={{ textAlign: "left", marginBottom: 8 }}>
            <h2 className="kf-title" style={{ margin: "0 0 10px" }}>
              What we do
            </h2>
            <p
              style={{
                margin: 0,
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "#6B6F73",
              }}
            >
              Three things, done with conviction, without compromise
            </p>
          </div>
        </div>
        <div className="wg">
          <div className="wg-grid" role="list">
            <div className="wg-dots" aria-hidden="true" />
            {whatWeDo.map((item, i) => (
              <div
                key={item.title}
                className={`wg-c${wwdIndex === i ? " on" : ""}`}
                role="listitem"
                tabIndex={0}
                onMouseEnter={() => setWwdIndex(i)}
                onFocus={() => setWwdIndex(i)}
              >
                <span className="wg-n">{i + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="home-only" style={{ width: "100%", overflowX: "clip" }}>
        <section id="key-facts" className="kf" aria-label="Key facts" style={{ marginTop: 0 }}>
          <div className="kf-in">
            <h2 className="kf-title">Key Facts</h2>
            <div className="kf-chips" role="tablist" aria-label="Key facts">
              {keyFacts.map((fact, i) => (
                <span key={fact.label} style={{ display: "contents" }}>
                  {i === 4 ? <span className="kf-br" aria-hidden="true" /> : null}
                  <button
                    type="button"
                    className={`kf-chip${factIndex === i ? " on" : ""}`}
                    role="tab"
                    id={`kf-tab-${i}`}
                    aria-controls={`kf-panel-${i}`}
                    aria-selected={factIndex === i}
                    onClick={() => setFactIndex(i)}
                  >
                    <FactIcon name={i} />
                    {fact.label}
                  </button>
                </span>
              ))}
            </div>
            <div className="kf-ds" aria-live="polite">
              {keyFacts.map((fact, i) => (
                <p
                  key={fact.label}
                  className={`kf-d${factIndex === i ? " on" : ""}`}
                  role="tabpanel"
                  id={`kf-panel-${i}`}
                  aria-labelledby={`kf-tab-${i}`}
                >
                  {fact.text}
                </p>
              ))}
            </div>
          </div>
        </section>
      </div>

      <section id="all-companies" className="ac home-only" aria-label="Our companies">
        <div className="ac-intro">
          <h2 className="ac-ih">Innovation across industries.</h2>
          <p className="ac-ip">
            C2 Group is made up of a diverse group of companies operating across
            different industries, brought together by shared expertise, innovation
            and a common vision.
          </p>
        </div>
        <div className="ac-in">
          <aside
            id="ac-drawer"
            className={`ac-side${filtersOpen ? " open" : ""}`}
            aria-label="Filter companies"
          >
            <button
              type="button"
              className="ac-x"
              aria-label="Close filters"
              onClick={() => setFiltersOpen(false)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
            <p className="ac-eye">Our companies</p>
            <p className="ac-total">
              <strong>{filtered.length}</strong> companies listed
            </p>
            {categories.map((c) => (
              <button
                key={c.label}
                type="button"
                className={`ac-cat${cat === c.id ? " on" : ""}`}
                aria-pressed={cat === c.id}
                onClick={() => {
                  setCat(c.id);
                  setSelected(null);
                  setFiltersOpen(false);
                }}
              >
                <span>{c.label}</span>
                <span className="ac-n">{c.count}</span>
              </button>
            ))}
          </aside>
          <div
            className={`ac-bd${filtersOpen ? " open" : ""}`}
            onClick={() => setFiltersOpen(false)}
          />
          <div className="ac-main">
            <div className="ac-fbar">
              <button
                type="button"
                className="ac-fb"
                aria-controls="ac-drawer"
                aria-expanded={filtersOpen}
                onClick={() => setFiltersOpen(true)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 6h16M7 12h10M10 18h4" />
                </svg>
                Filters
                <em>{filtered.length}</em>
              </button>
              <span className="ac-fcur">
                {categories.find((c) => c.id === cat)?.label ?? "All Companies"}
              </span>
            </div>
            <div className="ac-grid">
              {filtered.map((c, i) => (
                <a
                  key={c.name}
                  className="ac-logo"
                  style={{ order: i }}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${c.name} website`}
                  onClick={(e) => {
                    e.preventDefault();
                    selectCompany(c, i);
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.logo} alt={c.name} />
                </a>
              ))}
              <div
                className={`ac-det${selected ? " on" : ""}`}
                aria-live="polite"
                style={{ order: selected ? Math.floor(filtered.indexOf(selected) / 4) * 4 + 3 : 0 }}
              >
                <div className="ac-dt">
                  <h3>{selected?.name}</h3>
                  <p>{selected?.desc}</p>
                </div>
                {selected ? (
                  <a
                    className="ac-visit"
                    href={selected.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit website <span aria-hidden="true">→</span>
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="home-only" style={{ width: "100%", overflowX: "clip" }}>
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            boxSizing: "border-box",
            padding: "0 48px 24px",
          }}
        >
          <div
            className={`intro-p kf-more kf-car${aboutHold ? " hold" : ""}`}
            role="region"
            aria-roledescription="carousel"
            aria-label="About C2"
            onMouseEnter={() => setAboutHold(true)}
            onMouseLeave={() => setAboutHold(false)}
          >
            <div className="kf-slides" aria-live="polite">
              {aboutSlides.map((slide, i) => (
                <p key={slide.highlight} className={`kf-sl${aboutIndex === i ? " on" : ""}`}>
                  {slide.before}
                  <span className="kf-hl">{slide.highlight}</span>
                  {slide.after}
                </p>
              ))}
            </div>
            <div className="kf-nav" role="tablist" aria-label="Choose message">
              {aboutSlides.map((slide, i) => (
                <button
                  key={slide.highlight}
                  type="button"
                  className={`kf-nb${aboutIndex === i ? " on" : ""}`}
                  aria-label={`Show message ${i + 1}`}
                  onClick={() => setAboutIndex(i)}
                >
                  <i />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <section
        id="locations"
        style={{
          width: "100%",
          boxSizing: "border-box",
          background: "#FFFFFF",
          padding: "24px 0 96px",
        }}
      >
        <div className="loc" role="region" aria-label="Our locations">
          <div className="loc-bg" aria-hidden="true" />
          <div className="loc-map">
            <div className="loc-globe">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="loc-gimg"
                src="/sites/c2group/images/globe.png"
                width={765}
                height={932}
                alt="Black desk globe with location pins on South Africa and Australia"
              />
              <button
                type="button"
                className={`loc-pin${loc === 0 ? " on" : ""}`}
                style={{ left: "33.36%", top: "61.1%" }}
                aria-label="Show South African branches"
                aria-pressed={loc === 0}
                onClick={() => setLoc(0)}
              >
                <span className="loc-ring" />
                <span className="loc-tip">South Africa</span>
              </button>
              <button
                type="button"
                className={`loc-pin${loc === 1 ? " on" : ""}`}
                style={{ left: "80.6%", top: "58.5%" }}
                aria-label="Show Australian Branch details"
                aria-pressed={loc === 1}
                onClick={() => setLoc(1)}
              >
                <span className="loc-ring" />
                <span className="loc-tip">Australia</span>
              </button>
            </div>
          </div>
          <div className="loc-card">
            <p className="loc-eye">Our locations</p>
            <h2 className="loc-h">Where to find us</h2>
            <div className="loc-tabs" role="group" aria-label="Choose a location">
              <button
                type="button"
                className={`loc-tab${loc === 0 ? " on" : ""}`}
                aria-pressed={loc === 0}
                onClick={() => setLoc(0)}
              >
                South Africa
              </button>
              <button
                type="button"
                className={`loc-tab${loc === 1 ? " on" : ""}`}
                aria-pressed={loc === 1}
                onClick={() => setLoc(1)}
              >
                Australia
              </button>
            </div>
            <div className="loc-ds" aria-live="polite">
              <div className={`loc-d${loc === 0 ? " on" : ""}`}>
                <div className="loc-sub" role="group" aria-label="South African branches">
                  <button
                    type="button"
                    className={`loc-st${branch === 0 ? " on" : ""}`}
                    aria-pressed={branch === 0}
                    onClick={() => setBranch(0)}
                  >
                    Johannesburg
                  </button>
                  <button
                    type="button"
                    className={`loc-st${branch === 1 ? " on" : ""}`}
                    aria-pressed={branch === 1}
                    onClick={() => setBranch(1)}
                  >
                    Cape Town
                  </button>
                </div>
                <div className="loc-bs">
                  <div className={`loc-b${branch === 0 ? " on" : ""}`}>
                    <p>7 Corobrik Street, Meadowdale, Germiston, Johannesburg 1614.</p>
                    <p>
                      E-mail:{" "}
                      <a href="mailto:hello@c2group.co.za">hello@c2group.co.za</a>
                    </p>
                    <p>
                      Phone Number: <a href="tel:+270108234836">010 823 4836</a>
                    </p>
                  </div>
                  <div className={`loc-b${branch === 1 ? " on" : ""}`}>
                    <p>
                      Unit 13, The Pavilion, Central Park, Century Blvd, Century City,
                      Cape Town 7441.
                    </p>
                    <p>
                      E-mail:{" "}
                      <a href="mailto:hello@c2group.co.za">hello@c2group.co.za</a>
                    </p>
                    <p>
                      Phone Number: <a href="tel:+270108234836">010 823 4836</a>
                    </p>
                  </div>
                </div>
              </div>
              <div className={`loc-d${loc === 1 ? " on" : ""}`}>
                <h3>Australian Branch</h3>
                <p>C2 Investments Australia</p>
                <p>6/21 Waneroo Road, Joondanna, 6090.</p>
                <p>
                  Email:{" "}
                  <a href="mailto:hello@c2group.com.au">hello@c2group.com.au</a>
                </p>
                <p>
                  Phone Number: <a href="tel:94441363">9444 1363</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="ft" id="contact">
        <a className="ft-logo" href="#top" aria-label="C2 Technologies Group, back to top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/sites/c2group/images/c2-logo.png"
            width={940}
            height={457}
            alt="C2 Technologies Group"
          />
        </a>
        <div className="ft-top">
          <p className="ft-brand">Powered by C2GroupTech</p>
          <p className="ft-tag">
            Technology and motor-industry businesses, built for the long haul.
          </p>
        </div>
        <div className="ft-cols">
          <nav aria-label="Company">
            <h4>Company</h4>
            <ul>
              <li>
                <a href="#top">About Us</a>
              </li>
              <li>
                <a href="#what-we-do">What We Do</a>
              </li>
              <li>
                <a href="#all-companies">Our Companies</a>
              </li>
              <li>
                <a href={SOURCE.contact}>Contact Us</a>
              </li>
            </ul>
          </nav>
          <nav aria-label="Navigation">
            <h4>Navigation</h4>
            <ul>
              <li>
                <a href={SOURCE.team}>Our Team</a>
              </li>
              <li>
                <a href={BROCHURE_URL} target="_blank" rel="noopener noreferrer">
                  Brochure (PDF)
                </a>
              </li>
            </ul>
          </nav>
          <div>
            <h4>Contact</h4>
            <ul>
              <li className="ft-ct">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 7l9 6 9-6" />
                </svg>
                <a href="mailto:hello@c2group.co.za" style={{ color: "inherit", textDecoration: "none" }}>
                  hello@c2group.co.za
                </a>
              </li>
              <li className="ft-ct">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 21s-7-6.2-7-11.2A7 7 0 0119 9.8C19 14.8 12 21 12 21z" />
                  <circle cx="12" cy="9.8" r="2.6" />
                </svg>
                <span>South Africa</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="ft-bot">
          <span>© 2026 C2 Technologies Group. All rights reserved.</span>
          <div className="ft-legal">
            <a href={SOURCE.terms}>Terms &amp; Conditions</a>
            <a href={SOURCE.cookies}>Cookies</a>
            <a href={SOURCE.paia} target="_blank" rel="noopener noreferrer">
              PAIA Manual
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
