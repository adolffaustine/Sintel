import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Cpu, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { useSiteContent } from '../hooks/useContent.js';
import NetworkCanvas from './NetworkCanvas.jsx';
import ProjectVisual from './ProjectVisual.jsx';
import { EASE, Magnetic, SplitText } from '../lib/motion.jsx';

export default function Hero() {
  const content = useSiteContent();
  const { eyebrow, headline, subheadline, ctaPrimary, ctaSecondary, backgroundImage } = content.hero;
  const projects = content.projects || [];
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (projects.length <= 1) return undefined;
    const id = setInterval(() => setActive((prev) => (prev + 1) % projects.length), 5200);
    return () => clearInterval(id);
  }, [projects.length]);

  const currentProject = projects[active] || projects[0];

  return (
    <section id="top" className="hero">
      {/* Ambient PCB visual + living network constellation */}
      <div className="hero__bg" aria-hidden="true">
        {backgroundImage && (
          <img
            src={backgroundImage}
            alt=""
            className="hero__bg-img"
            loading="eager"
            decoding="async"
          />
        )}
        <div className="hero__scrim" />
        <span className="hero__orb hero__orb--a" />
        <span className="hero__orb hero__orb--b" />
        <span className="hero__orb hero__orb--c" />
        <NetworkCanvas density={0.95} />
      </div>

      <div className="container hero__grid">
        {/* Left: editorial headline & CTAs */}
        <div className="hero__content">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="eyebrow"
          >
            <span className="eyebrow__dot" aria-hidden="true" />
            {eyebrow || 'Dar es Salaam, Tanzania · Your Technology Partner'}
          </motion.div>

          <SplitText
            as="h1"
            text={headline || "Building Smarter Systems for Africa's Future"}
            highlight={['Smarter', "Africa's", 'Africa’s', 'Future']}
            className="hero__headline"
            delay={0.12}
            stagger={0.07}
            onMount
          />

          <motion.p
            className="hero__sub"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.42, ease: EASE }}
          >
            {subheadline}
          </motion.p>

          <motion.div
            className="hero__ctas"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.56, ease: EASE }}
          >
            <Magnetic strength={0.2}>
              <Link to="/projects" className="btn btn--primary btn--lg">
                {ctaPrimary || 'Explore Projects'} <ArrowRight size={18} />
              </Link>
            </Magnetic>
            <Magnetic strength={0.18}>
              <Link to="/contact" state={{ inquiryType: 'investor' }} className="btn btn--outline btn--lg">
                {ctaSecondary || 'Partner With Us'} <ArrowUpRight size={18} />
              </Link>
            </Magnetic>
          </motion.div>

          <motion.div
            className="hero__meta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.72 }}
          >
            <span className="hero__meta-item">
              <MapPin size={15} />
              <span><strong>Dar es Salaam</strong>, Tanzania</span>
            </span>
            <span className="hero__meta-item">
              <Sparkles size={15} />
              <span><strong>AI · IoT · Web</strong> & Cloud</span>
            </span>
            <span className="hero__meta-item">
              <ShieldCheck size={15} />
              <span><strong>7 UN SDGs</strong> Aligned</span>
            </span>
          </motion.div>
        </div>

        {/* Right: interactive rotating flagship product showcase */}
        {currentProject && (
          <motion.div
            className="hero-showcase"
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.95, delay: 0.3, ease: EASE }}
          >
            <div className="hero-showcase__card">
              <div className="hero-showcase__top">
                <span className="hero-showcase__live">
                  <span className="eyebrow__dot" aria-hidden="true" />
                  Featured Product
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  {currentProject.category && (
                    <span className="project-card__badge" style={{ padding: '3px 9px', fontSize: '0.62rem' }}>
                      {currentProject.category}
                    </span>
                  )}
                  <span className="hero-showcase__counter">
                    {String(active + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                  </span>
                </div>
              </div>

              <Link to={`/projects/${currentProject.id}`} style={{ display: 'block' }}>
                <div className="hero-showcase__media">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentProject.id}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.55, ease: EASE }}
                      style={{ width: '100%', height: '100%' }}
                    >
                      <ProjectVisual project={currentProject} loading="eager" compact />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`text-${currentProject.id}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.4, ease: EASE }}
                  >
                    <h2 className="hero-showcase__title">{currentProject.name}</h2>
                    <p className="hero-showcase__desc">{currentProject.tagline}</p>
                  </motion.div>
                </AnimatePresence>
              </Link>

              <div className="hero-showcase__tabs" role="tablist" aria-label="Featured projects">
                {projects.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === active}
                    aria-label={`Show ${p.name}`}
                    className="hero-showcase__tab"
                    onClick={() => setActive(idx)}
                  >
                    {idx === active && (
                      <motion.span
                        className="hero-showcase__tab-fill"
                        initial={{ scaleX: 0, transformOrigin: 'left center' }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 5.2, ease: 'linear' }}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="hero-showcase__meta-row" aria-hidden="true">
              <div className="hero-showcase__chip">
                <span className="hero-showcase__float-icon"><Cpu size={16} /></span>
                <div>
                  <strong>Full-Stack Deep Tech</strong>
                  <span>Hardware · AI · Software</span>
                </div>
              </div>
              <div className="hero-showcase__chip">
                <span className="hero-showcase__float-icon hero-showcase__float-icon--blue">
                  <Sparkles size={16} />
                </span>
                <div>
                  <strong>Swahili & English AI</strong>
                  <span>Built for local impact</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span>Scroll</span>
        <span className="hero__scroll-line" />
      </div>
    </section>
  );
}
