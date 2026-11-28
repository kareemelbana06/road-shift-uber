import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronDown,
  Clock3,
  DollarSign,
  MapPin,
  Menu,
  ShieldCheck,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

const GOOGLE_ADS_CONVERSION = "AW-18455663339/hL3YCOO9hfwcEOulrOBE";
const INVITE_LINK =
  "https://www.uber.com/signup/drive/deliver/?invite_code=11wbthb";

const faqs = [
  {
    question: "How do I get started?",
    answer:
      "Choose driving or delivery and follow the invitation link to begin your application. You can complete the signup steps online.",
  },
  {
    question: "Can I choose when I work?",
    answer:
      "Driving and delivery offer flexible ways to earn. Availability and scheduling options depend on your location and the platform.",
  },
  {
    question: "What do I need to sign up?",
    answer:
      "Requirements vary by role and location. You may need to meet minimum age requirements and provide valid identification and other requested documents.",
  },
  {
    question: "Where can I drive or deliver?",
    answer:
      "Opportunities are available in many cities across the United States. Check availability during signup for your area.",
  },
];

let hasTrackedSignupConversion = false;

function trackSignupConversion() {
  if (
    hasTrackedSignupConversion ||
    typeof window === "undefined" ||
    typeof window.gtag !== "function"
  ) {
    return;
  }

  hasTrackedSignupConversion = true;
  window.gtag("event", "conversion", {
    send_to: GOOGLE_ADS_CONVERSION,
    transport_type: "beacon",
  });
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Drive or Deliver in the USA | Get Started" },
      {
        name: "description",
        content:
          "Explore flexible driving and bike delivery opportunities in the USA.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    trackSignupConversion();

    const redirectTimer = window.setTimeout(() => {
      window.location.replace(INVITE_LINK);
    }, 10_000);

    return () => window.clearTimeout(redirectTimer);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header>
        <a className="wordmark" href="#top" aria-label="Roadshift home">
          <span>R</span> ROADSHIFT
        </a>
        <nav className="nav-desktop" aria-label="Main navigation">
          <a href="#opportunities">Opportunities</a>
          <a href="#how-it-works">How it works</a>
          <a href="#requirements">Requirements</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a className="nav-cta" href={INVITE_LINK}>
          Get started <ArrowRight size={14} aria-hidden="true" />
        </a>
        <button
          className="menu"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        {menuOpen && (
          <nav className="nav-mobile" aria-label="Mobile navigation">
            <a href="#opportunities" onClick={closeMenu}>
              Opportunities
            </a>
            <a href="#how-it-works" onClick={closeMenu}>
              How it works
            </a>
            <a href="#requirements" onClick={closeMenu}>
              Requirements
            </a>
            <a href="#faq" onClick={closeMenu}>
              FAQ
            </a>
            <a href={INVITE_LINK} onClick={closeMenu}>
              Get started <ArrowRight size={14} aria-hidden="true" />
            </a>
          </nav>
        )}
      </header>

      <main id="top">
        <section className="hero intro">
          <div className="hero-visual" aria-hidden="true">
            <div className="hero-scene hero-scene-car">
              <img src="/images/hero-car.webp" alt="" />
            </div>
            <div className="hero-scene hero-scene-bike">
              <img src="/images/hero-bike.webp" alt="" />
            </div>
          </div>
          <div className="hero-copy">
            <p className="pill">
              <span className="status-dot" />
              YOUR NEXT OPPORTUNITY STARTS HERE
            </p>
            <h1>Make the road work for you.</h1>
            <p className="lead">
              Get moving with flexible driving and delivery opportunities.
              Choose your path and take the first step today.
            </p>
            <div className="intro-actions">
              <a className="button primary" href={INVITE_LINK}>
                Explore opportunities <ArrowRight size={17} />
              </a>
              <a className="button secondary" href="#how-it-works">
                See how it works <ArrowDown size={16} />
              </a>
            </div>
            <p className="micro">
              <ShieldCheck size={16} aria-hidden="true" />
              Flexible opportunities <i />
              Get started online
            </p>
          </div>
          <span className="hero-tag hero-tag-car">DRIVE</span>
          <span className="hero-tag hero-tag-bike">DELIVER</span>
          <a className="hero-scroll" href="#opportunities">
            Discover your options <ArrowDown size={15} aria-hidden="true" />
          </a>
        </section>

        <section className="path-showcase shell" id="opportunities">
          <div className="section-label">
            <span>01 / FIND YOUR FIT</span>
            <p>Two ways to get moving</p>
            <h2>Choose your way forward.</h2>
          </div>
          <div className="path-options">
            <a className="option" href={INVITE_LINK}>
              <img
                src="/images/car-driver.webp"
                alt="Driver behind the wheel of a car"
                loading="lazy"
              />
              <div>
                <span>ON THE ROAD</span>
                <h3>Drive</h3>
                <p>Turn the time you have into an opportunity to earn.</p>
                <b>
                  Get started <ArrowRight size={16} aria-hidden="true" />
                </b>
              </div>
            </a>
            <a className="option" href={INVITE_LINK}>
              <img
                src="/images/bike-courier.webp"
                alt="Bike courier ready to make a delivery"
                loading="lazy"
              />
              <div>
                <span>AROUND YOUR CITY</span>
                <h3>Deliver</h3>
                <p>Explore delivery opportunities on two wheels.</p>
                <b>
                  Get started <ArrowRight size={16} aria-hidden="true" />
                </b>
              </div>
            </a>
          </div>
        </section>

        <section className="trust">
          <div className="trust-inner shell">
            <ShieldCheck size={28} aria-hidden="true" />
            <h2>
              A flexible way to make progress, on a schedule that works for
              you.
            </h2>
            <div className="trust-points">
              <p>
                Your time, your choice
                <span>Explore options that fit your routine.</span>
              </p>
              <p>
                Start online
                <span>Take the first step from wherever you are.</span>
              </p>
            </div>
          </div>
        </section>

        <section className="content-section shell" id="how-it-works">
          <div className="section-label">
            <span>02 / GET STARTED</span>
            <p>Simple steps</p>
            <h2>Your next chapter is a few steps away.</h2>
          </div>
          <div className="steps">
            <article>
              <span>01</span>
              <h3>Choose your opportunity</h3>
              <p>
                Decide whether driving or delivery is the right fit for you.
              </p>
            </article>
            <article>
              <span>02</span>
              <h3>Start your application</h3>
              <p>
                Follow the invitation link and provide the information
                requested for your location.
              </p>
            </article>
            <article>
              <span>03</span>
              <h3>Complete the next steps</h3>
              <p>
                Review the requirements and finish the signup process online.
              </p>
            </article>
          </div>
        </section>

        <section className="benefits shell">
          <div className="section-label">
            <span>03 / MAKE IT YOURS</span>
            <p>Built around flexibility</p>
            <h2>Work on your terms.</h2>
          </div>
          <div className="benefit-list">
            <p>
              <span>01</span> Choose when to get on the road
            </p>
            <p>
              <span>02</span> Explore opportunities in your area
            </p>
            <p>
              <span>03</span> Get started from your phone
            </p>
            <p>
              <span>04</span> Pick the path that suits you
            </p>
          </div>
        </section>

        <section className="requirements" id="requirements">
          <div className="requirement-inner shell">
            <div className="section-label">
              <span>04 / BEFORE YOU APPLY</span>
              <p>Know what to expect</p>
              <h2>Ready to take the first step?</h2>
            </div>
            <div className="requirement-columns">
              <div>
                <h3>
                  <MapPin size={17} aria-hidden="true" /> Your location
                </h3>
                <p>
                  <Check size={15} aria-hidden="true" /> Check availability in
                  your city
                </p>
                <p>
                  <Check size={15} aria-hidden="true" /> Review local
                  requirements
                </p>
              </div>
              <div>
                <h3>
                  <Clock3 size={17} aria-hidden="true" /> Your signup
                </h3>
                <p>
                  <Check size={15} aria-hidden="true" /> Have your details
                  ready
                </p>
                <p>
                  <Check size={15} aria-hidden="true" /> Follow the online
                  steps
                </p>
              </div>
              <small>
                Eligibility, vehicle, and document requirements vary by
                opportunity and location. Check the signup flow for details.
              </small>
            </div>
          </div>
        </section>

        <section className="usa shell">
          <div>
            <p className="pill">OPPORTUNITIES ACROSS THE USA</p>
            <h2>Find your next move close to home.</h2>
            <p>
              Explore available opportunities in your area and see which path
              is right for you.
            </p>
          </div>
          <svg
            viewBox="0 0 600 360"
            role="img"
            aria-label="Illustration representing the United States"
          >
            <path d="m55 95 39 7 28-14 40 8 21-12 38 11 31-8 29 13 28-7 32 12 28-9 24 12 28-6 28 17 42-7 31 16 24 1-8 26-18 7-5 24-19 8-7 27-26 6-14 26-30-8-16 21-29-7-17 20-30-9-18 17-28-14-17 14-29-16-18 9-21-19-24 5-12-24-26 2-8-24-22-5-7-26-20-10-2-26-17-12 10-25-10-16 15-24-6-21 25-16 22 7 17-19 31 7 15-17 30 9 20-14 29 10 18-13 30 13 22-10 23 13 25-7 25 12 21-5 21 15 21-3Z" />
            <circle cx="190" cy="170" r="7" />
            <circle cx="300" cy="205" r="7" />
            <circle cx="414" cy="150" r="7" />
          </svg>
        </section>

        <section className="faq shell" id="faq">
          <div className="section-label">
            <span>05 / GOOD TO KNOW</span>
            <p>Frequently asked questions</p>
            <h2>Before you get moving.</h2>
          </div>
          <div className="accordion">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;

              return (
                <div className="faq-row" key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                  >
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {faq.question}
                    <ChevronDown size={18} aria-hidden="true" />
                  </button>
                  {isOpen && <p>{faq.answer}</p>}
                </div>
              );
            })}
          </div>
        </section>

        <section className="closing shell">
          <div className="closing-mark">
            <div>R</div>
          </div>
          <p className="pill">YOUR NEXT STEP STARTS HERE</p>
          <h2>Ready when you are.</h2>
          <p>Explore your options and get started today.</p>
          <a className="button primary" href={INVITE_LINK}>
            Continue to signup <ArrowRight size={17} />
          </a>
        </section>
      </main>

      <footer className="shell">
        <a className="wordmark" href="#top">
          <span>R</span> ROADSHIFT
        </a>
        <nav aria-label="Footer navigation">
          <a href="#opportunities">Opportunities</a>
          <a href="#how-it-works">How it works</a>
          <a href="#requirements">Requirements</a>
          <a href="#faq">FAQ</a>
          <a href={INVITE_LINK}>Get started</a>
        </nav>
        <p>
          Explore flexible driving and delivery opportunities in the United
          States. Availability and requirements vary by location.
        </p>
        <small>
          <DollarSign size={12} aria-hidden="true" /> Opportunity details and
          eligibility are determined during signup.
        </small>
      </footer>
    </>
  );
}
