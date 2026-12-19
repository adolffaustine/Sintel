import { useState } from 'react';

const KNOWN_WEBP = new Set([
  '/images/about-banner.jpg',
  '/images/domain-ai.jpg',
  '/images/hero-bg.jpg',
  '/images/project-crop.jpg',
  '/images/project-water.jpg',
  '/images/service-corporate.jpg',
  '/images/service-hosting.jpg',
]);

/**
 * Image with automatic WebP upgrade only for verified bundled WebP assets and
 * a graceful branded fallback if the file is missing or fails to load.
 */
export default function Img({ src, alt = '', className = '', loading = 'lazy', fallback, ...rest }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return fallback !== undefined ? fallback : <span className={`img-fallback ${className}`} aria-hidden="true" />;
  }

  const webp = KNOWN_WEBP.has(src) ? src.replace(/\.jpe?g$/i, '.webp') : null;

  return (
    <picture className="img-picture">
      {webp && <source srcSet={webp} type="image/webp" />}
      <img
        src={src}
        alt={alt}
        className={className}
        loading={loading}
        decoding="async"
        onError={() => setFailed(true)}
        {...rest}
      />
    </picture>
  );
}
