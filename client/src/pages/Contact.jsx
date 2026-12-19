import { ArrowUpRight, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import ContactForm from '../components/ContactForm.jsx';
import { useSiteContent } from '../hooks/useContent.js';
import { Reveal, SplitText } from '../lib/motion.jsx';

export default function Contact() {
  const content = useSiteContent();
  const { title, subtitle, investorNote, image: contactImage } = content.contact;
  const { email, phones, location, instagram, instagramHandle } = content.contactInfo;

  return (
    <section className="contact-page">
      <div className="page-banner">
        <div className="page-banner__bg" aria-hidden="true">
          <img
            src={contactImage || '/images/service-corporate.jpg'}
            alt="Sintel Technologies team collaborating"
            className="page-banner__img"
            loading="eager"
          />
          <div className="page-banner__overlay" />
        </div>
        <div className="container page-banner__content">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              Contact & Partnerships
            </p>
            <SplitText as="h1" text={title} highlight={['Smarter', 'Together']} className="page-banner__title" onMount />
            <p className="page-banner__sub">{subtitle}</p>
          </Reveal>
        </div>
      </div>

      <div className="section">
        <div className="container">
          <Reveal className="section-head">
            <h2 className="section-title">
              Get in Touch
              <span className="section-title__underline" aria-hidden="true" />
            </h2>
            <p className="section-subtitle">{investorNote}</p>
          </Reveal>

          <div className="contact-page__grid">
            <Reveal className="card contact-page__info">
              <h3 className="contact-page__info-title">Direct Channels</h3>
              <p className="contact-page__info-desc">
                Have a project idea, school pilot request, IT support need, or investment inquiry? Reach our team directly in Dar es Salaam.
              </p>

              <a className="contact-page__detail" href={`mailto:${email}`}>
                <span className="contact-page__detail-icon"><Mail size={18} /></span>
                <span>
                  <span className="contact-page__detail-label">Email</span>
                  <span className="contact-page__detail-value">{email}</span>
                </span>
              </a>

              {phones.map((phone, i) => (
                <a className="contact-page__detail" key={i} href={`tel:${phone.replace(/[^+\d]/g, '')}`}>
                  <span className="contact-page__detail-icon"><Phone size={18} /></span>
                  <span>
                    <span className="contact-page__detail-label">Phone {phones.length > 1 ? i + 1 : ''}</span>
                    <span className="contact-page__detail-value">{phone}</span>
                  </span>
                </a>
              ))}

              <a
                className="contact-page__detail"
                href={instagram || 'https://www.instagram.com/sintel_tz/'}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-page__detail-icon"><Instagram size={18} /></span>
                <span>
                  <span className="contact-page__detail-label">Instagram</span>
                  <span className="contact-page__detail-value">{instagramHandle || '@sintel_tz'}</span>
                </span>
              </a>

              <div className="contact-page__detail">
                <span className="contact-page__detail-icon"><MapPin size={18} /></span>
                <span>
                  <span className="contact-page__detail-label">Location</span>
                  <span className="contact-page__detail-value">{location || 'Dar es Salaam, Tanzania'}</span>
                </span>
              </div>

              <a href={`mailto:${email}`} className="btn btn--outline" style={{ marginTop: 8, alignSelf: 'flex-start' }}>
                Send Direct Email <ArrowUpRight size={16} />
              </a>
            </Reveal>

            <Reveal className="card contact-page__form-wrap" delay={100}>
              <h3 className="contact-page__info-title" style={{ marginBottom: 18 }}>Send Us a Message</h3>
              <ContactForm embedded />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
