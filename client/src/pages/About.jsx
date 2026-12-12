import Reveal from '../components/Reveal.jsx';
import VisionMission from '../components/VisionMission.jsx';
import Values from '../components/Values.jsx';
import WhyInvest from '../components/WhyInvest.jsx';
import Team from '../components/Team.jsx';
import { useSiteContent } from '../hooks/useContent.js';

const INTRO =
  "Sintel Technologies is an African deep-tech company working at the intersection of AI, IoT, embedded systems, electronics and networking — and we don't stop at research. We build our own products for Africa's hardest problems, and we deliver that same engineering discipline as services: infrastructure and hosting, custom corporate systems across agriculture, finance, education, security and beyond, applied research, and data services. Every solution starts as something that has to work in the field, not a slide deck.";

export default function About() {
  const content = useSiteContent();
  const bannerImage = content.contact?.image || '/images/about-banner.jpg';
  const { title: bannerTitle, subtitle: bannerSubtitle } = content.contact;

  return (
    <>
      <section className="about-banner contact-page__banner">
        <div className="about-banner__image contact-page__banner-image-wrap">
          <div className="about-banner__fallback contact-page__banner-fallback" aria-hidden="true" />
          <img
            src={bannerImage}
            alt="Sintel Technologies engineering team collaborating"
            className="about-banner__img contact-page__banner-image"
            loading="eager"
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
          <div className="about-banner__overlay contact-page__banner-overlay" aria-hidden="true" />
          <div className="about-banner__content contact-page__banner-content container">
            <Reveal as="div" className="about-banner__head contact-page__banner-head">
              <h1 className="contact-page__banner-title">{bannerTitle}</h1>
              <p className="contact-page__banner-sub">{bannerSubtitle || INTRO}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="container about-page__container">
        <Reveal as="div" className="section-head">
          <h2 className="section-title">Who We Are<span className="section-title__underline" aria-hidden="true" /></h2>
          <p className="section-subtitle">{INTRO}</p>
        </Reveal>
        <VisionMission />
        <Values />
        <WhyInvest />
        <Team />
      </div>
    </>
  );
}
