import { useEffect, useRef, useState, Children } from 'react';
import {
  motion,
  animate,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import Img from '../components/Img.jsx';

/** Shared easing — a soft "expo out" that reads as premium, not bouncy. */
export const EASE = [0.16, 1, 0.3, 1];

/* -------------------------------------------------------------------------- */
/* Reveal — fade + rise once when scrolled into view                           */
/* -------------------------------------------------------------------------- */
export function Reveal({ as = 'div', delay = 0, y = 32, x = 0, scale = 1, duration = 0.9, className = '', children, ...rest }) {
  const Comp = motion[as] || motion.div;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y, x, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration, ease: EASE, delay: delay / 1000 }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

/* -------------------------------------------------------------------------- */
/* Stagger — parent orchestrates children that use <StaggerItem>               */
/* -------------------------------------------------------------------------- */
const staggerParent = (stagger, delayChildren) => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren } },
});

export const itemVariants = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
};

export function Stagger({ as = 'div', stagger = 0.09, delay = 0, className = '', children, ...rest }) {
  const Comp = motion[as] || motion.div;
  return (
    <Comp
      className={className}
      variants={staggerParent(stagger, delay)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

export function StaggerItem({ as = 'div', className = '', variants = itemVariants, children, ...rest }) {
  const Comp = motion[as] || motion.div;
  return (
    <Comp className={className} variants={variants} {...rest}>
      {children}
    </Comp>
  );
}

/* -------------------------------------------------------------------------- */
/* SplitText — headline words slide up out of a mask, one after another        */
/* -------------------------------------------------------------------------- */
export function SplitText({
  text = '',
  as = 'h2',
  className = '',
  highlight = [],
  delay = 0,
  stagger = 0.06,
  onMount = false,
}) {
  const Comp = motion[as] || motion.h2;
  const words = String(text).split(/\s+/).filter(Boolean);
  const hl = highlight.map((w) => w.toLowerCase());
  const trigger = onMount
    ? { initial: 'hidden', animate: 'show' }
    : { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } };

  return (
    <Comp className={`split ${className}`} aria-label={text} variants={staggerParent(stagger, delay)} {...trigger}>
      {words.map((word, i) => {
        const bare = word.replace(/[^\p{L}\p{N}'’-]/gu, '').toLowerCase();
        return (
          <span className="split__mask" aria-hidden="true" key={`${word}-${i}`}>
            <motion.span
              className={`split__word${hl.includes(bare) ? ' text-gradient' : ''}`}
              variants={{
                hidden: { y: '110%', rotate: 4 },
                show: { y: '0%', rotate: 0, transition: { duration: 1, ease: EASE } },
              }}
            >
              {word}
            </motion.span>
            {i < words.length - 1 ? ' ' : ''}
          </span>
        );
      })}
    </Comp>
  );
}

/* -------------------------------------------------------------------------- */
/* CountUp — animates the numeric part of "7", "120+", "99.9%" into view       */
/* -------------------------------------------------------------------------- */
export function CountUp({ value, duration = 2, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const match = String(value).match(/^(\D*)([\d.,]+)(.*)$/);
  const prefix = match ? match[1] : '';
  const target = match ? parseFloat(match[2].replace(/,/g, '')) : 0;
  const suffix = match ? match[3] : '';
  const decimals = match && match[2].includes('.') ? match[2].split('.')[1].length : 0;
  const [display, setDisplay] = useState(match ? (0).toFixed(decimals) : value);

  useEffect(() => {
    if (!inView || !match) return undefined;
    const controls = animate(0, target, {
      duration,
      ease: EASE,
      onUpdate: (v) => setDisplay(v.toFixed(decimals)),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, target]);

  return (
    <span ref={ref} className={className}>
      {match ? `${prefix}${display}${suffix}` : value}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* Magnetic — child drifts toward the pointer while hovered                    */
/* -------------------------------------------------------------------------- */
export function Magnetic({ strength = 0.28, className = '', children }) {
  const ref = useRef(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span ref={ref} className={`magnetic ${className}`} style={{ x, y }} onMouseMove={onMove} onMouseLeave={reset}>
      {children}
    </motion.span>
  );
}

/* -------------------------------------------------------------------------- */
/* ParallaxImage — clip-path reveal on entry, image drifts while scrolling     */
/* -------------------------------------------------------------------------- */
export function ParallaxImage({ src, alt = '', className = '', amount = 10, eager = false, children, fallback }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);

  return (
    <motion.div
      ref={ref}
      className={`pimg ${className}`}
      initial={{ clipPath: 'inset(14% 8% 14% 8% round 28px)', opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 28px)', opacity: 1 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1.4, ease: EASE }}
    >
      <motion.div className="pimg__inner" style={{ y, scale: 1 + amount / 50 }}>
        <Img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} className="pimg__img" fallback={fallback} />
      </motion.div>
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* Marquee — infinite horizontal ticker (pure CSS, paused on hover)            */
/* -------------------------------------------------------------------------- */
export function Marquee({ children, speed = 40, reverse = false, className = '' }) {
  const items = Children.toArray(children);
  return (
    <div className={`marquee ${reverse ? 'marquee--reverse' : ''} ${className}`} style={{ '--marquee-speed': `${speed}s` }}>
      <div className="marquee__track">
        {[0, 1].map((copy) => (
          <div className="marquee__group" key={copy} aria-hidden={copy === 1}>
            {items}
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ScrollWords — paragraph whose words light up as you scroll past             */
/* -------------------------------------------------------------------------- */
function ScrollWord({ progress, range, children }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <span className="scroll-words__word">
      <motion.span style={{ opacity }}>{children}</motion.span>{' '}
    </span>
  );
}

export function ScrollWords({ text = '', as = 'p', className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = String(text).split(/\s+/).filter(Boolean);
  const Tag = as;
  return (
    <Tag ref={ref} className={`scroll-words ${className}`} aria-label={text}>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <ScrollWord key={`${w}-${i}`} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {w}
          </ScrollWord>
        ))}
      </span>
    </Tag>
  );
}

/* -------------------------------------------------------------------------- */
/* useSpotlight — writes pointer position to CSS vars for a radial glow        */
/* -------------------------------------------------------------------------- */
export function spotlightHandlers() {
  return {
    onMouseMove: (e) => {
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    },
  };
}

/* -------------------------------------------------------------------------- */
/* TiltCard — subtle 3D tilt + spotlight following the pointer                 */
/* -------------------------------------------------------------------------- */
export function TiltCard({ as = 'div', className = '', max = 6, children, ...rest }) {
  const rx = useSpring(0, { stiffness: 180, damping: 20 });
  const ry = useSpring(0, { stiffness: 180, damping: 20 });
  const Comp = motion[as] || motion.div;

  const onMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * max * 2);
    rx.set(-(py - 0.5) * max * 2);
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <Comp
      className={`tilt spotlight ${className}`}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      onMouseMove={onMove}
      onMouseLeave={reset}
      {...rest}
    >
      {children}
    </Comp>
  );
}
