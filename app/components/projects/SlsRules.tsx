import { EnlargeIcon } from '../ui/EnlargeIcon';
import { ruleGroups } from '../../data/sls-rules';
import { PortfolioImage } from '../ui/PortfolioImage';

export function SlsRules({ onInspect }: { onInspect: (src: string) => void }) {
  return <div className="hub-rule-grid">
    {ruleGroups.map(({ title, examples }) => (
      <section key={title} className={examples.length > 1 ? 'rule-pair' : undefined}>
        <h4>{title}</h4>
        {examples.map(({ src, alt, caption }) => (
          <figure key={src}>
            {src.endsWith('.mp4') ? (
              <video src={src} aria-label={alt} loop muted playsInline className="video-autoplay" />
            ) : (
              <button type="button" onClick={() => onInspect(src)} aria-label={`Enlarge ${alt}`}>
                <PortfolioImage src={src} alt={alt} sizes="(min-width: 1024px) 520px, 90vw" />
                <EnlargeIcon />
              </button>
            )}
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </section>
    ))}
  </div>;
}
