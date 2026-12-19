import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import ServicesGrid from '../components/ServicesGrid.jsx';
import { Magnetic, Reveal, SplitText } from '../lib/motion.jsx';

export default function Services() {
  return (
    <>
      <section className="page-banner">
        <div className="page-banner__bg" aria-hidden="true">
          <img
            src="/images/service-hosting.jpg"
            alt="Modern server and cloud infrastructure corridor"
            className="page-banner__img"
            loading="eager"
          />
          <div className="page-banner__overlay" />
        </div>
        <div className="container page-banner__content">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              Software, Hardware & IT Services
            </p>
            <SplitText
              as="h1"
              text="Your Technology Partner From Idea to Deployment"
              highlight={['Technology', 'Partner']}
              className="page-banner__title"
              onMount
            />
            <p className="page-banner__sub">
              From AI and smart systems to custom business software, websites, mobile apps, networking, cloud hosting, and staff IT training — built for Tanzania and beyond.
            </p>
          </Reveal>
        </div>
      </section>

      <ServicesGrid />

      <section className="section section--tight">
        <div className="container">
          <Reveal className="cta-band">
            <h2 className="cta-band__title">Need a technology solution tailored to your team?</h2>
            <p className="cta-band__subtitle">
              Tell us what challenge is slowing your business or school down — our engineers will scope a practical path forward.
            </p>
            <div className="cta-band__actions">
              <Magnetic strength={0.2}>
                <Link to="/contact" state={{ inquiryType: 'partner' }} className="btn btn--primary btn--lg">
                  Let’s Talk Today <ArrowUpRight size={18} />
                </Link>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
