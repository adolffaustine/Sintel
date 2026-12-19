import { Compass, Globe, Layers, Rocket } from 'lucide-react';
import { useSiteContent } from '../hooks/useContent.js';
import { Reveal, SplitText, TiltCard } from '../lib/motion.jsx';
import { cardAccentStyle } from '../utils/cardAccent.js';

const ICONS = {
  layers: Layers,
  compass: Compass,
  'globe-2': Globe,
  globe: Globe,
  rocket: Rocket,
};

export default function WhyInvest() {
  const content = useSiteContent();
  return (
    <section id="why-invest" className="section why-invest">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">For Investors & Partners</p>
          <SplitText
            as="h2"
            text="Why Partner & Invest in Sintel"
            highlight={['Sintel']}
            className="section-title"
          />
          <span className="section-title__underline" aria-hidden="true" />
        </Reveal>

        <div className="why-invest__grid">
          {content.whyInvest.map((item, i) => {
            const Icon = ICONS[item.icon] || Layers;
            return (
              <Reveal key={item.title} delay={i * 75}>
                <TiltCard className="card why-invest-card" max={4} style={cardAccentStyle(i)}>
                  <span className="why-invest-card__icon">
                    <Icon size={22} strokeWidth={1.8} />
                  </span>
                  <h3 className="why-invest-card__title">{item.title}</h3>
                  <p className="why-invest-card__desc">{item.description}</p>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
