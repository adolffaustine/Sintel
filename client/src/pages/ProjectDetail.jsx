import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useSiteContent } from '../hooks/useContent.js';
import { sdgColor } from '../data/sdgColors.js';
import { cardAccentStyle } from '../utils/cardAccent.js';
import ProjectVisual from '../components/ProjectVisual.jsx';
import { Magnetic, Reveal } from '../lib/motion.jsx';
import NotFound from './NotFound.jsx';

export default function ProjectDetail() {
  const content = useSiteContent();
  const { id } = useParams();
  const projects = content.projects;
  const index = projects.findIndex((p) => p.id === id);

  if (index === -1) return <NotFound />;

  const project = projects[index];
  const prevProject = projects[(index - 1 + projects.length) % projects.length];
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <section className="section project-detail" style={{ paddingTop: 'calc(var(--nav-h) + 40px)' }}>
      <div className="container">
        <div className="project-detail__inner">
          <Reveal className="project-detail__back">
            <Link to="/projects" className="project-detail__back-link">
              <ArrowLeft size={16} /> Back to all projects
            </Link>
          </Reveal>

          <Reveal className="card project-detail__card" style={cardAccentStyle(index)}>
            <span className="project-card__bar" aria-hidden="true" />
            <div className="project-detail__cover-wrap">
              <ProjectVisual project={project} className="project-detail__cover" loading="eager" />
            </div>

            <div className="project-card__meta-row">
              <p className="project-card__eyebrow">PROJECT {String(index + 1).padStart(2, '0')}</p>
              <div className="project-card__meta-badges">
                {project.category && <span className="project-card__badge">{project.category}</span>}
                {project.status && <span className="project-card__badge project-card__badge--status">{project.status}</span>}
              </div>
            </div>
            <h1 className="project-card__name project-detail__name">{project.name}</h1>
            <p className="project-card__tagline">{project.tagline}</p>
            <p className="project-card__desc">{project.description}</p>

            <div className="project-card__features">
              <p className="project-card__features-label">Key Capabilities</p>
              <ul>
                {(project.features || []).map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>

            <p className="project-card__impact">{project.impact}</p>

            <div className="project-card__sdgs" aria-label="Related Sustainable Development Goals">
              {(project.sdgs || []).map((num) => (
                <span key={num} className="sdg-badge" style={{ background: sdgColor(num) }}>
                  SDG {num}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal className="cta-band project-detail__cta" delay={90}>
            <h2 className="cta-band__title">Interested in piloting or investing in {project.name}?</h2>
            <p className="cta-band__subtitle">
              We welcome live technical demos, school & enterprise pilots, and investor due diligence.
            </p>
            <div className="cta-band__actions">
              <Magnetic strength={0.2}>
                <Link to="/contact" state={{ inquiryType: 'investor' }} className="btn btn--primary btn--lg">
                  Get in Touch <ArrowUpRight size={18} />
                </Link>
              </Magnetic>
            </div>
          </Reveal>

          <nav className="project-detail__nav" aria-label="Other projects">
            <Link to={`/projects/${prevProject.id}`} className="project-detail__nav-link">
              <ArrowLeft size={16} /> {prevProject.name}
            </Link>
            <Link to={`/projects/${nextProject.id}`} className="project-detail__nav-link">
              {nextProject.name} <ArrowRight size={16} />
            </Link>
          </nav>
        </div>
      </div>
    </section>
  );
}
