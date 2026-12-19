import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Reveal } from '../lib/motion.jsx';

export default function NotFound() {
  return (
    <section className="not-found">
      <Reveal className="container" style={{ maxWidth: 560 }}>
        <p className="not-found__code text-gradient">404</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--text-hi)', marginBottom: 12 }}>
          Page Not Found
        </h1>
        <p style={{ color: 'var(--text-mid)', marginBottom: 28 }}>
          The page you’re looking for may have moved or doesn’t exist. Head back to explore Sintel Technologies.
        </p>
        <Link to="/" className="btn btn--primary btn--lg">
          <ArrowLeft size={18} /> Back to Home
        </Link>
      </Reveal>
    </section>
  );
}
