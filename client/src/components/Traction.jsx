import { useSiteContent } from '../hooks/useContent.js';
import { CountUp, Stagger, StaggerItem } from '../lib/motion.jsx';

export default function Traction() {
  const content = useSiteContent();
  return (
    <section id="traction" className="section section--tight traction">
      <div className="container">
        <Stagger className="traction__grid" stagger={0.08}>
          {content.traction.map((item) => (
            <StaggerItem key={item.label} className="traction__item">
              <span className="traction__stat gradient-text">
                <CountUp value={`${item.stat}${item.suffix || ''}`} duration={1.7} />
              </span>
              <p className="traction__label">{item.label}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
