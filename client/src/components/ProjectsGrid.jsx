import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useSiteContent } from '../hooks/useContent.js';
import { sdgColor } from '../data/sdgColors.js';
import { cardAccentStyle } from '../utils/cardAccent.js';
import ProjectVisual from './ProjectVisual.jsx';
import { Reveal, spotlightHandlers } from '../lib/motion.jsx';

export default function ProjectsGrid() {
  const content = useSiteContent();
  return (
    <div className="projects__grid">
      {content.projects.map((project, i) => (
        <Reveal key={project.id} delay={(i % 2) * 100}>
          <article
            className="card spotlight project-card"
            style={cardAccentStyle(i)}
            {...spotlightHandlers()}
          >
            <span className="project-card__bar" aria-hidden="true" />
            <Link to={`/projects/${project.id}`} className="project-card__cover-wrap" aria-label={`View ${project.name}`}>
              <ProjectVisual project={project} className="project-card__cover" loading="eager" />
            </Link>

            <div className="project-card__meta-row">
              <p className="project-card__eyebrow">PROJECT {String(i + 1).padStart(2, '0')}</p>
              <div className="project-card__meta-badges">
                {project.category && <span className="project-card__badge">{project.category}</span>}
                {project.status && <span className="project-card__badge project-card__badge--status">{project.status}</span>}
              </div>
            </div>
            <h3 className="project-card__name">{project.name}</h3>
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

            <div className="project-card__foot">
              <div className="project-card__sdgs" aria-label="Related Sustainable Development Goals">
                {(project.sdgs || []).map((num) => (
                  <span key={num} className="sdg-badge" style={{ background: sdgColor(num) }}>
                    {num}
                  </span>
                ))}
              </div>

              <Link to={`/projects/${project.id}`} className="project-card__link">
                View Details <ArrowRight size={16} />
              </Link>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
