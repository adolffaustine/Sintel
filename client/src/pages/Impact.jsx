import SdgSection from '../components/SdgSection.jsx';
import { Reveal, SplitText } from '../lib/motion.jsx';

export default function Impact() {
  return (
    <>
      <section className="page-banner">
        <div className="page-banner__bg" aria-hidden="true">
          <img
            src="/images/project-crop.jpg"
            alt="Solar IoT crop sensor deployed in East African farmland"
            className="page-banner__img"
            loading="eager"
          />
          <div className="page-banner__overlay" />
        </div>
        <div className="container page-banner__content">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              Social & Environmental Impact
            </p>
            <SplitText
              as="h1"
              text="Measurable Progress Across 7 Global Goals"
              highlight={['7', 'Global', 'Goals']}
              className="page-banner__title"
              onMount
            />
            <p className="page-banner__sub">
              We engineer practical systems for education, food security, clean water, digital infrastructure, and climate resilience across Tanzania and East Africa.
            </p>
          </Reveal>
        </div>
      </section>
      <SdgSection />
    </>
  );
}
