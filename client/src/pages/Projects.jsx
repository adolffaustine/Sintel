import ProjectsGrid from '../components/ProjectsGrid.jsx';
import { Reveal, SplitText } from '../lib/motion.jsx';

export default function Projects() {
  return (
    <>
      <section className="page-banner">
        <div className="page-banner__bg" aria-hidden="true">
          <img
            src="/images/project-msaada.jpg"
            alt="Sintel AI voice and conversational system"
            className="page-banner__img"
            loading="eager"
          />
          <div className="page-banner__overlay" />
        </div>
        <div className="container page-banner__content">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              The Portfolio
            </p>
            <SplitText
              as="h1"
              text="Prototypes Already in the Field"
              highlight={['Already', 'Field']}
              className="page-banner__title"
              onMount
            />
            <p className="page-banner__sub">
              Explore our flagship AI, IoT, and hardware systems built for education, agriculture, clean water, and accessible digital services across East Africa.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section projects">
        <div className="container">
          <ProjectsGrid />
        </div>
      </section>
    </>
  );
}
