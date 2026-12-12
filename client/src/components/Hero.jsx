import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSiteContent } from '../hooks/useContent.js';

export default function Hero() {
  const content = useSiteContent();
  const { subheadline, ctaPrimary, ctaSecondary, backgroundImage: heroBgImage } = content.hero;

  const [mounted, setMounted] = useState(false);

  // Staggered mount animation
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="top" className="hero-dark">
      {/* ── Background ──────────────────────────────────────── */}
      <div className="hero-dark__bg" aria-hidden="true">
        {heroBgImage ? (
          <>
            <div className="hero-dark__bg-fallback" aria-hidden="true" />
            <img
              src={heroBgImage}
              alt=""
              className="hero-dark__bg-image"
              aria-hidden="true"
              decoding="async"
              loading="eager"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <div className="hero-dark__overlay" aria-hidden="true" />
          </>
        ) : (
          <div className="hero-dark__bg-fallback" aria-hidden="true" />
        )}
        <span className="hero-dark__orb hero-dark__orb--a" />
        <span className="hero-dark__orb hero-dark__orb--b" />
        <span className="hero-dark__orb hero-dark__orb--c" />

        {/* Particle grid */}
        <div className="hero-dark__particles">
          {Array.from({ length: 80 }).map((_, i) => (
            <span key={i} className="hero-dark__particle" style={{ animationDelay: `${(i * 0.17) % 3}s` }} />
          ))}
        </div>

        {/* Animated circuit SVG */}
        <svg
          className="hero-dark__circuit"
          viewBox="0 0 1200 700"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <g stroke="#22f2c0" strokeWidth="1" opacity="0.25">
            <path className="hero-dark__circuit-line" d="M0 120 H300 L360 180 H600 L660 120 H900" />
            <path className="hero-dark__circuit-line" style={{ animationDelay: '0.4s' }} d="M0 350 H180 L240 290 H520 L580 350 H1200" />
            <path className="hero-dark__circuit-line" style={{ animationDelay: '0.8s' }} d="M0 560 H240 L300 500 H500" />
            <path className="hero-dark__circuit-line" style={{ animationDelay: '0.2s' }} d="M100 0 V180 L160 240 V460 L100 520 V700" />
            <path className="hero-dark__circuit-line" style={{ animationDelay: '1.0s' }} d="M1100 0 V280 L1040 340 V700" />
            <path className="hero-dark__circuit-line" style={{ animationDelay: '0.6s' }} d="M600 0 V140 L660 200 V380" />
          </g>
          <g fill="#22f2c0" opacity="0.4">
            <circle cx="300" cy="120" r="3.5" />
            <circle cx="600" cy="120" r="3.5" />
            <circle cx="180" cy="350" r="3.5" />
            <circle cx="580" cy="350" r="3.5" />
            <circle cx="100" cy="180" r="3.5" />
            <circle cx="1040" cy="340" r="3.5" />
            <circle cx="660" cy="200" r="3.5" />
            <circle cx="300" cy="500" r="3.5" />
          </g>
        </svg>
      </div>

      {/* ── Main grid ───────────────────────────────────────── */}
      <div className="hero-dark__inner container">

        {/* Centered content */}
        <div className={`hero-dark__content${mounted ? ' hero-dark__content--visible' : ''}`}>

          {/* Headline */}
          <h1 className="hero-dark__headline">
            Engineering Africa's Next Systems
          </h1>

          {/* Subheadline */}
          <p className="hero-dark__sub">
            {subheadline || 'Building intelligent, resilient infrastructure for Africa\'s emerging digital economy — from AI models to embedded IoT systems.'}
          </p>

          {/* CTAs */}
          <div className="hero-dark__ctas">
            <Link to="/projects" className="btn btn--primary btn--lg">
              {ctaPrimary || 'Explore Projects'}
            </Link>
            <Link to="/contact" state={{ inquiryType: 'investor' }} className="btn btn--outline btn--lg hero-dark__cta-outline">
              {ctaSecondary || 'Partner With Us'}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
