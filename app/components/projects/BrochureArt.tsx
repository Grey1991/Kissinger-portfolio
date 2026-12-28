import { brochureArt, brochurePages } from '../../data/sls-brochure';
import { PortfolioImage } from '../ui/PortfolioImage';

type Artwork = keyof typeof brochureArt | 'submit';

export function BrochureArt({ name }: { name: Artwork }) {
  if (name === 'submit') {
    return <span className="fold-form">
      <PortfolioImage src="/slshub/Selected Screens /Submit a Form.png" sizes="1000px" alt="Club and form selection in Submit a Form" />
    </span>;
  }
  const art = brochureArt[name];
  const [x, y, w, h] = art.box;
  const clipPath = 'outline' in art
    ? 'polygon(' + art.outline.map(([px, py]) => ((px - x) / w * 100) + '% ' + ((py - y) / h * 100) + '%').join(',') + ')'
    : undefined;

  return <span className={'guide-art art-' + name}>
    <span style={{ aspectRatio: w + '/' + h, clipPath }}>
      <PortfolioImage src="/slshub/Launch Brochure.png" alt={art.alt} sizes="720px"
        style={{ width: 104000 / w + '%', left: -100 * x / w + '%', top: -100 * y / h + '%' }} />
    </span>
  </span>;
}

export function FlagWave() {
  return <svg className="fold-wave" viewBox="0 0 300 90" aria-hidden="true">
    <path fill="#ffca37" d="M0 40Q65 0 150 37T300 20V90H0Z"/>
    <path fill="#df392e" d="M0 64Q75 22 150 54T300 35V90H0Z"/>
  </svg>;
}

// Reuse the reader spreads so a new PDF export also updates the four preview sheets.
const previewSheets = [
  { name: 'cover', page: 0, column: 0 },
  { name: 'dashboard', page: 0, column: 1 },
  { name: 'menus', page: 1, column: 0 },
  { name: 'forms', page: 1, column: 1 },
];

export function BrochureStack() {
  return <span className="guide-stack" aria-hidden="true">
    {previewSheets.map(({ name, page, column }) => (
      <span key={name} className={'guide-sheet sheet-' + name}>
        {name === 'cover' && (
          <span className="sheet-bleed">
            <PortfolioImage src={brochurePages[page].src} alt="" original />
            <PortfolioImage src={brochurePages[page].src} alt="" original />
          </span>
        )}
        <span className="sheet-panel">
          <PortfolioImage src={brochurePages[page].src} alt="" original style={{ left: -100 * column + '%' }} />
        </span>
      </span>
    ))}
  </span>;
}
