import { Accessibility, Cpu, Target, Users } from 'lucide-react';
import { useSiteContent } from '../hooks/useContent.js';
import { Reveal, SplitText, TiltCard } from '../lib/motion.jsx';
import { cardAccentStyle } from '../utils/cardAccent.js';

const ICONS = {
  cpu: Cpu,
  users: Users,
  accessibility: Accessibility,
  target: Target,
};

export default function Values() {
  const content = useSiteContent();
  return (
    <section id="values" className="section values">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Our Principles</p>
          <SplitText as="h2" text="What We Stand For" highlight={['Stand', 'For']} className="section-title" />
          <span className="section-title__underline" aria-hidden="true" />
        </Reveal>

        <div className="values__grid">
          {content.values.map((value, i) => {
            const Icon = ICONS[value.icon] || Cpu;
            return (
              <Reveal key={value.title} delay={i * 75}>
                <TiltCard className="card value-card" max={4} style={cardAccentStyle(i)}>
                  <div className="value-card__top">
                    <span className="value-card__icon">
                      <Icon size={22} strokeWidth={1.8} />
                    </span>
                    <span className="value-card__num">0{i + 1}</span>
                  </div>
                  <h3 className="value-card__title">{value.title}</h3>
                  <p className="value-card__desc">{value.description}</p>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
