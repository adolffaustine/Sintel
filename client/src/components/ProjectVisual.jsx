import { BookOpen, Hand, Type, Volume2 } from 'lucide-react';
import Img from './Img.jsx';

/**
 * Interactive branded UI mockup for Maktaba AI reflecting its real inclusive
 * features from @sintel_tz (Swahili/English Q&A, Sign Language, Audio, Easy-Read).
 */
export function MaktabaMockup({ compact = false }) {
  return (
    <div className="maktaba-mock" aria-label="Maktaba AI interactive learning preview">
      <div className="maktaba-mock__header">
        <span className="maktaba-mock__brand">
          <span className="maktaba-mock__brand-icon">
            <BookOpen size={13} strokeWidth={2.2} />
          </span>
          Maktaba AI
        </span>
        <span className="maktaba-mock__badge">Offline Ready · SW/EN</span>
      </div>

      <div className="maktaba-mock__chat">
        <div className="maktaba-mock__bubble maktaba-mock__bubble--user">
          Umeme ni nini? Eleza kwa ufupi.
        </div>
        <div className="maktaba-mock__bubble maktaba-mock__bubble--ai">
          <strong>Umeme</strong> ni aina ya nishati inayowezesha kuwasha taa, vifaa vya darasani na mashine — chanzo: <em>Sayansi Darasa la 6</em>.
          {!compact && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
              <span className="maktaba-mock__wave" aria-hidden="true">
                <span /><span /><span /><span />
              </span>
              <span style={{ fontSize: '0.62rem', color: '#22f2c0' }}>Sikiliza kwa sauti</span>
            </div>
          )}
        </div>
      </div>

      <div className="maktaba-mock__features">
        <span className="maktaba-mock__pill"><Hand size={11} /> Lugha ya Alama</span>
        <span className="maktaba-mock__pill"><Volume2 size={11} /> Sikiliza</span>
        <span className="maktaba-mock__pill"><Type size={11} /> Maandishi Rahisi</span>
      </div>
    </div>
  );
}

/**
 * Renders the best visual asset for a project: interactive mockup for Maktaba AI,
 * verified high-res photography for the rest.
 */
export default function ProjectVisual({ project, className = '', loading = 'lazy', compact = false }) {
  if (project?.useCustomVisual === 'maktaba' || project?.id === 'maktaba-ai') {
    return <MaktabaMockup compact={compact} />;
  }
  return (
    <Img
      src={project?.imageUrl}
      alt={project?.name || 'Sintel project'}
      className={className}
      loading={loading}
    />
  );
}
