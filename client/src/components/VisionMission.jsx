import { useSiteContent } from '../hooks/useContent.js';
import { Reveal, TiltCard } from '../lib/motion.jsx';

export default function VisionMission() {
  const content = useSiteContent();
  const { vision, mission } = content;

  return (
    <section id="vision" className="section section--tight vision-mission">
      <div className="container">
        <div className="vision-mission__grid">
          <Reveal>
            <TiltCard className="statement-card statement-card--accent" max={4}>
              <span className="statement-card__tag">{vision.title}</span>
              <p className="statement-card__text">{vision.statement}</p>
            </TiltCard>
          </Reveal>
          <Reveal delay={110}>
            <TiltCard className="statement-card statement-card--violet" max={4}>
              <span className="statement-card__tag">{mission.title}</span>
              <p className="statement-card__text">{mission.statement}</p>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
