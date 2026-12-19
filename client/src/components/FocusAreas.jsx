import { BrainCircuit, Cpu, Globe, Network, RadioTower, Sprout } from 'lucide-react';
import { useSiteContent } from '../hooks/useContent.js';
import DomainVisual from './DomainVisual.jsx';
import { Reveal, SplitText, TiltCard } from '../lib/motion.jsx';
import { cardAccentStyle } from '../utils/cardAccent.js';

const ICONS = {
  'brain-circuit': BrainCircuit,
  'radio-tower': RadioTower,
  globe: Globe,
  cpu: Cpu,
  network: Network,
  sprout: Sprout,
};

export default function FocusAreas() {
  const content = useSiteContent();
  return (
    <section id="focus-areas" className="section focus-areas">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Core Engineering Domains</p>
          <SplitText
            as="h2"
            text="Six Disciplines, One Engineering Team"
            highlight={['One', 'Engineering']}
            className="section-title"
          />
          <span className="section-title__underline" aria-hidden="true" />
        </Reveal>

        <div className="focus-areas__grid">
          {content.focusAreas.map((area, i) => {
            const Icon = ICONS[area.icon] || Cpu;
            const kind = area.visual || area.icon || 'ai';
            return (
              <Reveal key={area.title} delay={(i % 3) * 80}>
                <TiltCard className="card focus-card" max={5} style={cardAccentStyle(i)}>
                  <div className="focus-card__visual">
                    <DomainVisual kind={kind} />
                  </div>
                  <div className="focus-card__head">
                    <span className="focus-card__icon">
                      <Icon size={19} strokeWidth={1.85} />
                    </span>
                    <h3 className="focus-card__title">{area.title}</h3>
                  </div>
                  <p className="focus-card__desc">{area.description}</p>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
