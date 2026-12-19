import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useSiteContent } from '../hooks/useContent.js';
import { sdgColor } from '../data/sdgColors.js';
import DomainVisual from './DomainVisual.jsx';
import { Reveal, SplitText, TiltCard } from '../lib/motion.jsx';

export default function SdgSection() {
  const content = useSiteContent();
  const { title, subtitle, sdgs } = content.sdgSection;

  return (
    <section id="impact" className="section sdg-section">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            UN Sustainable Development Goals
          </p>
          <SplitText as="h2" text={title} highlight={['Global', 'Goals']} className="section-title" />
          <span className="section-title__underline" aria-hidden="true" />
          <p className="section-subtitle">{subtitle}</p>
        </Reveal>

        <div className="sdg-grid">
          {sdgs.map((sdg, i) => (
            <Reveal key={sdg.number} delay={(i % 3) * 70}>
              <TiltCard
                className="card sdg-card"
                max={4}
                style={{ '--sdg-color': sdgColor(sdg.number) }}
              >
                <div className="sdg-card__top">
                  <span className="sdg-card__num">{sdg.number}</span>
                  <span className="sdg-card__tag">SDG Goal {sdg.number}</span>
                </div>
                <h3 className="sdg-card__name">{sdg.name}</h3>
                {sdg.project && (
                  <p className="sdg-card__project">
                    Linked product: <strong style={{ color: 'var(--text-hi)' }}>{sdg.project}</strong>
                  </p>
                )}
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal className="sdg-orbit-wrap" delay={120}>
          <div className="sdg-orbit__visual">
            <DomainVisual kind="sdg" />
          </div>
          <div>
            <p className="eyebrow">Accountable Engineering</p>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem, 2.8vw, 2.1rem)', color: 'var(--text-hi)', marginBottom: 14 }}>
              Impact Designed In — Not Bolted On
            </h3>
            <p style={{ color: 'var(--text-mid)', lineHeight: 1.7, marginBottom: 22 }}>
              Every Sintel prototype is mapped to real community metrics — students reached with inclusive learning tools,
              smallholder farms guided by local soil data, safe drinking water points monitored proactively, and faster
              bilingual public-service delivery.
            </p>
            <Link to="/contact" state={{ inquiryType: 'grant' }} className="btn btn--primary">
              Partner on Impact <ArrowRight size={16} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
