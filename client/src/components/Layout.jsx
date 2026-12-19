import { useState } from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import Nav from './Nav.jsx';
import Footer from './Footer.jsx';
import SmoothScroll, { scrollToTop } from './SmoothScroll.jsx';
import ScrollProgress from './ScrollProgress.jsx';
import { EASE } from '../lib/motion.jsx';

/** Freezes the outlet for the lifetime of one page so the exit animation shows the old page. */
function FrozenOutlet() {
  const outlet = useOutlet();
  const [frozen] = useState(outlet);
  return frozen;
}

export default function Layout() {
  const { pathname } = useLocation();

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <ScrollProgress />
      <a href="#main" className="skip-link">Skip to content</a>
      <Nav />
      <AnimatePresence mode="wait" onExitComplete={scrollToTop}>
        <motion.main
          id="main"
          key={pathname}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } }}
          exit={{ opacity: 0, y: -16, transition: { duration: 0.35, ease: [0.4, 0, 1, 1] } }}
        >
          <FrozenOutlet />
        </motion.main>
      </AnimatePresence>
      <motion.div
        key={`curtain-${pathname}`}
        className="route-curtain"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.55, ease: EASE, delay: 0.04 }}
        aria-hidden="true"
      />
      <Footer />
    </MotionConfig>
  );
}
