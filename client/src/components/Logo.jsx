/**
 * Sintel wordmark — the circuit "S" emblem (transparent, light) next to a
 * typeset wordmark that echoes the logo's gradient "N".
 */
export default function Logo({ showWordmark = true, className = '' }) {
  return (
    <span className={`logo ${className}`}>
      <span className="logo__mark-wrap">
        <img src="/sintel-mark.png" alt="" className="logo__mark" width="38" height="32" aria-hidden="true" />
      </span>
      {showWordmark && (
        <span className="logo__word">
          <span className="logo__name">
            SI<span className="logo__n">N</span>TEL
          </span>
          <span className="logo__sub">Technologies</span>
        </span>
      )}
      <span className="sr-only">Sintel Technologies</span>
    </span>
  );
}
