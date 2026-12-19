import { BarChart3, Briefcase, Code2, Cpu, Scale, Shield } from 'lucide-react';
import { useSiteContent } from '../hooks/useContent.js';
import { Reveal, SplitText, TiltCard } from '../lib/motion.jsx';
import { cardAccentStyle } from '../utils/cardAccent.js';

const ICONS = {
  shield: Shield,
  cpu: Cpu,
  briefcase: Briefcase,
  'bar-chart': BarChart3,
  code: Code2,
  scale: Scale,
};

function initials(name) {
  return String(name || 'ST').trim().slice(0, 2).toUpperCase();
}

export default function Team() {
  const content = useSiteContent();
  const { title, subtitle, members } = content.team;

  return (
    <section id="team" className="section team">
      <div className="container">
        <Reveal className="section-head section-head--center">
          <p className="eyebrow">Leadership & Builders</p>
          <SplitText as="h2" text={title} highlight={['Engineers,', 'Purpose']} className="section-title section-title--center" />
          <span className="section-title__underline section-title__underline--center" aria-hidden="true" />
          <p className="section-subtitle">{subtitle}</p>
        </Reveal>

        <div className="team__grid">
          {members.map((member, i) => {
            const Icon = ICONS[member.icon] || Cpu;
            return (
              <Reveal key={`${member.name}-${i}`} delay={(i % 3) * 70}>
                <TiltCard className="card team-card" max={4} style={cardAccentStyle(i)}>
                  <div className="team-card__avatar" aria-hidden="true">
                    {initials(member.name)}
                  </div>
                  <div className="team-card__info">
                    <span className="team-card__name">{member.name}</span>
                    {member.role && <span className="team-card__role">{member.role}</span>}
                    <span className="team-card__discipline" style={{ display: 'inline-flex', alignItems: 'center', gap: 5, marginTop: 2 }}>
                      <Icon size={13} />
                      {member.discipline || 'Sintel Technologies'}
                    </span>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
