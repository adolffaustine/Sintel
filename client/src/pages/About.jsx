import VisionMission from '../components/VisionMission.jsx';
import Values from '../components/Values.jsx';
import WhyInvest from '../components/WhyInvest.jsx';
import Team from '../components/Team.jsx';
import { useSiteContent } from '../hooks/useContent.js';
import { Reveal, SplitText, ScrollWords } from '../lib/motion.jsx';

const INTRO =
  'Sintel Technology Company Ltd is a Tanzanian deep-tech company working at the intersection of AI, IoT, embedded systems, electronics, software, and networking. We build our own products for East Africa’s real challenges — and deliver that same engineering rigor as services for businesses, schools, and institutions.';

export default function About() {
  const content = useSiteContent();
  return (
    <>
      <section className="page-banner">
        <div className="page-banner__bg" aria-hidden="true">
          <img
            src="/images/about-banner.jpg"
            alt="Sintel Technologies engineers collaborating on hardware"
            className="page-banner__img"
            loading="eager"
          />
          <div className="page-banner__overlay" />
        </div>
        <div className="container page-banner__content">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              About Sintel · {content.contactInfo?.location || 'Dar es Salaam, Tanzania'}
            </p>
            <SplitText
              as="h1"
              text="Engineering That Starts in the Field"
              highlight={['Field']}
              className="page-banner__title"
              onMount
            />
            <p className="page-banner__sub">{INTRO}</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container" style={{ maxWidth: 920 }}>
          <ScrollWords text="Every system we design — from Maktaba AI in classrooms to solar soil sensors on smallholder farms — is built to survive real-world constraints and deliver measurable impact." />
        </div>
      </section>

      <VisionMission />
      <div className="section-sep" />
      <Values />
      <div className="section-sep" />
      <WhyInvest />
      <div className="section-sep" />
      <Team />
    </>
  );
}
