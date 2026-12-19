import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { ArrowUpRight, Instagram } from 'lucide-react';
import Logo from './Logo.jsx';
import { EASE, Magnetic } from '../lib/motion.jsx';
import { useSiteContent } from '../hooks/useContent.js';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/impact', label: 'Impact' },
  { to: '/contact', label: 'Contact' },
];

export default function Nav() {
  const content = useSiteContent();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { scrollY } = useScroll();
  const instagramUrl = content.contactInfo?.instagram || content.meta?.instagram || 'https://www.instagram.com/sintel_tz/';

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 520 && y > prev && !menuOpen);
  });

  useEffect(() => setMenuOpen(false), [location.pathname]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    if (window.__lenis) (menuOpen ? window.__lenis.stop() : window.__lenis.start());
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const isActive = (to) => (to === '/' ? location.pathname === '/' : location.pathname.startsWith(to));

  return (
    <>
      <motion.header
        className={`nav ${scrolled ? 'nav--scrolled' : ''} ${menuOpen ? 'nav--open' : ''}`}
        animate={{ y: hidden ? '-110%' : '0%' }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        <div className="nav__inner">
          <Link to="/" className="nav__brand" aria-label="Sintel Technologies home">
            <Logo />
          </Link>

          <nav className="nav__links" aria-label="Primary">
            {LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === '/'} className="nav__link">
                {isActive(link.to) && (
                  <motion.span
                    layoutId="nav-pill"
                    className="nav__pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="nav__link-label">{link.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="nav__actions">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nav__social"
              aria-label="Sintel on Instagram (@sintel_tz)"
              title="@sintel_tz"
            >
              <Instagram size={17} />
            </a>
            <Magnetic strength={0.18}>
              <Link to="/contact" state={{ inquiryType: 'investor' }} className="btn btn--primary btn--sm nav__cta">
                Partner With Us <ArrowUpRight size={15} />
              </Link>
            </Magnetic>
            <button
              className={`nav__burger ${menuOpen ? 'is-open' : ''}`}
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ clipPath: 'circle(0% at calc(100% - 44px) 38px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 44px) 38px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 44px) 38px)' }}
            transition={{ duration: 0.65, ease: EASE }}
          >
            <nav className="mobile-menu__links" aria-label="Mobile">
              {LINKS.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, y: 34 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.14 + i * 0.055, duration: 0.55, ease: EASE }}
                >
                  <NavLink to={link.to} end={link.to === '/'} className="mobile-menu__link">
                    <span className="mobile-menu__index">0{i + 1}</span>
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>
            <motion.div
              className="mobile-menu__foot"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
            >
              <a href={`mailto:${content.contactInfo.email}`}>{content.contactInfo.email}</a>
              {content.contactInfo.phones.map((p) => (
                <a key={p} href={`tel:${p.replace(/[^+\d]/g, '')}`}>{p}</a>
              ))}
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>
                Instagram: @sintel_tz
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
