import { BrainCircuit, Briefcase, Database, FlaskConical, Globe, Network, Server } from 'lucide-react';
import { useSiteContent } from '../hooks/useContent.js';
import DomainVisual from './DomainVisual.jsx';
import Img from './Img.jsx';
import { Reveal, SplitText, TiltCard } from '../lib/motion.jsx';
import { cardAccentStyle } from '../utils/cardAccent.js';

const ICONS = {
  'brain-circuit': BrainCircuit,
  globe: Globe,
  briefcase: Briefcase,
  server: Server,
  network: Network,
  'flask-conical': FlaskConical,
  database: Database,
};

export default function ServicesGrid() {
  const content = useSiteContent();
  return (
    <section id="services" className="section services">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Full-Stack Capabilities</p>
          <SplitText
            as="h2"
            text={content.services.title}
            highlight={['Clients', 'Partners']}
            className="section-title"
          />
          <span className="section-title__underline" aria-hidden="true" />
          <p className="section-subtitle">{content.services.subtitle}</p>
        </Reveal>

        <div className="services__grid">
          {content.services.items.map((service, i) => {
            const Icon = ICONS[String(service.icon || '').trim()] || Server;
            const useVisual = !service.image || service.visual === 'web' || service.visual === 'research';
            return (
              <Reveal key={service.title} delay={(i % 2) * 90}>
                <TiltCard className="card service-card" max={4} style={cardAccentStyle(i)}>
                  <div className="service-card__media">
                    {service.image && !useVisual ? (
                      <Img
                        src={service.image}
                        alt={service.title}
                        className="service-card__image"
                        loading="eager"
                      />
                    ) : (
                      <div style={{ width: '88%', height: '88%' }}>
                        <DomainVisual kind={service.visual || service.icon || 'ai'} />
                      </div>
                    )}
                  </div>

                  <div className="service-card__header">
                    <span className="service-card__icon">
                      <Icon size={20} strokeWidth={1.8} />
                    </span>
                    <h3 className="service-card__title">{service.title}</h3>
                  </div>

                  <p className="service-card__desc">{service.description}</p>

                  {service.tags && service.tags.length > 0 && (
                    <div className="service-card__tags">
                      {service.tags.map((tag) => (
                        <span key={tag} className="service-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
