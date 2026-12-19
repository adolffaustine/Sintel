import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Briefcase,
  Building2,
  Database,
  FlaskConical,
  Globe,
  GraduationCap,
  Home as HomeIcon,
  Instagram,
  Network,
  Server,
} from 'lucide-react';
import Hero from '../components/Hero.jsx';
import Traction from '../components/Traction.jsx';
import FocusAreas from '../components/FocusAreas.jsx';
import ProjectVisual from '../components/ProjectVisual.jsx';
import { useSiteContent } from '../hooks/useContent.js';
import { cardAccentStyle } from '../utils/cardAccent.js';
import { sdgColor } from '../data/sdgColors.js';
import { Magnetic, Marquee, Reveal, ScrollWords, SplitText, TiltCard, spotlightHandlers } from '../lib/motion.jsx';

const SERVICE_ICONS = {
  'brain-circuit': BrainCircuit,
  globe: Globe,
  briefcase: Briefcase,
  server: Server,
  network: Network,
  'flask-conical': FlaskConical,
  database: Database,
};

const PILLARS = [
  {
    icon: Building2,
    title: 'Smart Business',
    desc: 'AI customer assistants, web & mobile apps, HR/payroll/inventory/POS systems, reliable office networking, and managed cloud hosting.',
  },
  {
    icon: HomeIcon,
    title: 'Smart Home & Hardware',
    desc: 'Custom IoT sensor nodes, embedded electronics, automation systems, and rugged 3D-designed enclosures engineered to last.',
  },
  {
    icon: GraduationCap,
    title: 'Smart Education',
    desc: 'Maktaba AI brings inclusive learning to every student with Swahili/English answers, audio playback, sign language, and textbook grounding.',
  },
];

export default function Home() {
  const content = useSiteContent();
  const instagramUrl = content.contactInfo?.instagram || content.meta?.instagram || 'https://www.instagram.com/sintel_tz/';

  return (
    <>
      <Hero />

      {/* Infinite Tech Marquee */}
      <div className="ticker-band" aria-hidden="true">
        <Marquee speed={36}>
          {[
            'Maktaba AI',
            'Msaada / Huduma AI',
            'Smart Water Filtration',
            'Crop Recommendation IoT',
            'Web & Mobile Development',
            'Cloud & Cybersecurity',
            'Business Software',
            'Embedded Systems',
          ].map((item) => (
            <span key={item} className="ticker-item">
              {item} <span className="ticker-item__star">✦</span>
            </span>
          ))}
        </Marquee>
      </div>

      {/* Traction Counters */}
      <Traction />

      {/* Editorial Manifesto Band */}
      <section className="section section--tight">
        <div className="container" style={{ maxWidth: 960 }}>
          <ScrollWords text="We turn ideas into technology that works — combining deep hardware engineering, inclusive Swahili & English AI, and resilient digital infrastructure built in Dar es Salaam for East Africa and beyond." />
        </div>
      </section>

      <div className="section-sep" />

      {/* Smart Systems Pillars (from @sintel_tz) */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head section-head--center">
            <p className="eyebrow">Smart Systems</p>
            <SplitText
              as="h2"
              text="Technology Built for Business, Home & Education"
              highlight={['Business,', 'Home', 'Education']}
              className="section-title section-title--center"
            />
            <span className="section-title__underline section-title__underline--center" aria-hidden="true" />
          </Reveal>

          <div className="pillars__grid">
            {PILLARS.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={i * 90}>
                  <TiltCard className="card pillar-card" max={5} style={cardAccentStyle(i)}>
                    <span className="pillar-card__icon">
                      <Icon size={24} strokeWidth={1.8} />
                    </span>
                    <h3 className="pillar-card__title">{pillar.title}</h3>
                    <p className="pillar-card__desc">{pillar.desc}</p>
                  </TiltCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <div className="section-sep" />

      {/* Flagship Products Portfolio */}
      <section id="projects" className="section projects">
        <div className="container">
          <Reveal className="section-head section-head--split">
            <div>
              <p className="eyebrow">Flagship Portfolio</p>
              <SplitText
                as="h2"
                text="Prototypes Already Shaping the Field"
                highlight={['Shaping', 'Field']}
                className="section-title"
              />
              <span className="section-title__underline" aria-hidden="true" />
            </div>
            <Link to="/projects" className="btn btn--outline">
              All Projects <ArrowRight size={16} />
            </Link>
          </Reveal>

          <div className="projects__grid">
            {content.projects.map((project, i) => (
              <Reveal key={project.id} delay={(i % 2) * 100}>
                <Link
                  to={`/projects/${project.id}`}
                  className="card spotlight project-card"
                  style={cardAccentStyle(i)}
                  {...spotlightHandlers()}
                >
                  <span className="project-card__bar" aria-hidden="true" />
                  <div className="project-card__cover-wrap">
                    <ProjectVisual project={project} className="project-card__cover" loading="eager" />
                  </div>
                  <div className="project-card__meta-row">
                    <p className="project-card__eyebrow">PROJECT {String(i + 1).padStart(2, '0')}</p>
                    <div className="project-card__meta-badges">
                      {project.category && <span className="project-card__badge">{project.category}</span>}
                      {project.status && <span className="project-card__badge project-card__badge--status">{project.status}</span>}
                    </div>
                  </div>
                  <h3 className="project-card__name">{project.name}</h3>
                  <p className="project-card__tagline">{project.tagline}</p>
                  <div className="project-card__foot">
                    <div className="project-card__sdgs" aria-label="SDGs">
                      {(project.sdgs || []).map((num) => (
                        <span key={num} className="sdg-badge" style={{ background: sdgColor(num) }}>
                          {num}
                        </span>
                      ))}
                    </div>
                    <span className="project-card__link">
                      Explore <ArrowRight size={16} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="section-sep" />

      {/* 6 Core Technical Domains with Animated SVGs */}
      <FocusAreas />

      <div className="section-sep" />

      {/* Services Teaser */}
      <section className="section services-teaser">
        <div className="container">
          <Reveal className="section-head section-head--split">
            <div>
              <p className="eyebrow">Technology Services</p>
              <SplitText
                as="h2"
                text="How Sintel Helps Your Organization"
                highlight={['Helps', 'Organization']}
                className="section-title"
              />
              <span className="section-title__underline" aria-hidden="true" />
            </div>
            <Link to="/services" className="btn btn--outline">
              Explore Services <ArrowRight size={16} />
            </Link>
          </Reveal>

          <div className="services-teaser__grid">
            {content.services.items.map((service, i) => {
              const Icon = SERVICE_ICONS[String(service.icon || '').trim()] || Server;
              return (
                <Reveal key={service.title} delay={(i % 3) * 70}>
                  <Link
                    to="/services"
                    className="card spotlight services-teaser__item"
                    style={cardAccentStyle(i)}
                    {...spotlightHandlers()}
                  >
                    <span className="services-teaser__icon">
                      <Icon size={22} strokeWidth={1.8} />
                    </span>
                    <h3 className="services-teaser__title">{service.title}</h3>
                    <p className="services-teaser__desc">{service.description}</p>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA Band */}
      <section className="section">
        <div className="container">
          <Reveal className="cta-band">
            <p className="eyebrow" style={{ marginBottom: 20 }}>
              <span className="eyebrow__dot" aria-hidden="true" />
              Follow Our Journey · @sintel_tz
            </p>
            <h2 className="cta-band__title">Ready to build smarter solutions together?</h2>
            <p className="cta-band__subtitle">
              Whether you’re looking to partner, invest, deploy smart systems, or build your digital platform — let’s talk.
            </p>
            <div className="cta-band__actions">
              <Magnetic strength={0.2}>
                <Link to="/contact" state={{ inquiryType: 'investor' }} className="btn btn--primary btn--lg">
                  Partner With Us <ArrowUpRight size={18} />
                </Link>
              </Magnetic>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline btn--lg"
              >
                <Instagram size={18} /> Follow @sintel_tz
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
