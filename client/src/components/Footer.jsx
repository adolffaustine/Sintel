import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { useSiteContent } from '../hooks/useContent.js';
import Logo from './Logo.jsx';
import { Marquee } from '../lib/motion.jsx';

const COLUMNS = [
  {
    title: 'Company',
    links: [
      { to: '/', label: 'Home' },
      { to: '/about', label: 'About' },
      { to: '/impact', label: 'Impact' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { to: '/services', label: 'Services' },
      { to: '/projects', label: 'Projects' },
      { to: '/contact', label: 'Contact' },
    ],
  },
];

export default function Footer() {
  const content = useSiteContent();
  const projects = content.projects || [];
  const instagramUrl = content.contactInfo?.instagram || content.meta?.instagram || 'https://www.instagram.com/sintel_tz/';
  const instagramHandle = content.contactInfo?.instagramHandle || '@sintel_tz';
  const location = content.contactInfo?.location || 'Dar es Salaam, Tanzania';

  const toTop = () => {
    if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer__marquee" aria-hidden="true">
        <Marquee speed={48}>
          {[
            'Artificial Intelligence',
            'Smart Systems',
            'IoT & Hardware',
            'Web & Mobile Apps',
            'Cloud & Security',
            'Networking',
            'Maktaba AI',
            'Data & Research',
          ].map((t) => (
            <span key={t} className="footer__marquee-item">
              {t} <span className="footer__marquee-star">✦</span>
            </span>
          ))}
        </Marquee>
      </div>

      <div className="container footer__top">
        <div className="footer__brand">
          <Logo />
          <p className="footer__tagline">{content.footer.tagline}</p>
          <Link to="/contact" state={{ inquiryType: 'investor' }} className="footer__big-link">
            Start a conversation <ArrowUpRight size={24} />
          </Link>
        </div>

        {COLUMNS.map((col) => (
          <nav className="footer__col" aria-label={col.title} key={col.title}>
            <p className="footer__col-title">{col.title}</p>
            {col.links.map((l) => (
              <Link key={l.to} to={l.to} className="footer__link">
                {l.label}
              </Link>
            ))}
          </nav>
        ))}

        <nav className="footer__col" aria-label="Products">
          <p className="footer__col-title">Products</p>
          {projects.slice(0, 4).map((p) => (
            <Link key={p.id} to={`/projects/${p.id}`} className="footer__link">
              {p.name}
            </Link>
          ))}
        </nav>

        <div className="footer__col">
          <p className="footer__col-title">Connect</p>
          <a className="footer__link footer__contact" href={`mailto:${content.contactInfo.email}`}>
            <Mail size={15} /> {content.contactInfo.email}
          </a>
          {content.contactInfo.phones.map((phone) => (
            <a key={phone} className="footer__link footer__contact" href={`tel:${phone.replace(/[^+\d]/g, '')}`}>
              <Phone size={15} /> {phone}
            </a>
          ))}
          <a className="footer__link footer__contact" href={instagramUrl} target="_blank" rel="noopener noreferrer">
            <Instagram size={15} /> {instagramHandle}
          </a>
          <span className="footer__link footer__contact" style={{ cursor: 'default' }}>
            <MapPin size={15} /> {location}
          </span>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© {new Date().getFullYear()} Sintel Technology Company Ltd. All rights reserved.</p>
        <p className="footer__made">Dar es Salaam, Tanzania · Engineered for Africa & the World</p>
        <button type="button" className="footer__top-btn" onClick={toTop} aria-label="Back to top">
          <ArrowUp size={18} />
        </button>
      </div>

      <div className="footer__giant" aria-hidden="true">SINTEL</div>
    </footer>
  );
}
