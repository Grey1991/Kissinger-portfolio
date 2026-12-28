import type { Workflow } from '../../data/hubx';
import { JoinLens, useJoinLens } from './JoinLens';
import { PortfolioImage } from '../ui/PortfolioImage';

type Screen = Workflow['screens'][number];

// Match the preview's viewport, including the extra space around the wider Groups table.
const sourceWidth = 790;
const ratio = sourceWidth / 2562;
const height = sourceWidth * 1433 / 2017;

export function HubXDetail({ screen, src }: { screen: Screen; src: string }) {
  const lens = useJoinLens();
  const wide = screen.file === 'groups';
  const frameWidth = (wide ? 2452 : 2017) * ratio;
  const frameHeight = frameWidth * height / sourceWidth;
  const left = (wide ? 41 : 260) * ratio;
  const top = wide ? (1532 * ratio - frameHeight) / 2 : 50 * ratio;
  const [x, y, w, h] = screen.focus;
  const scale = Math.min(4, frameWidth * .9 / w, frameHeight * .82 / h);
  const clamp = (mid: number, edge: number, size: number, extent: number) =>
    Math.max(edge + size * .05, Math.min(mid - extent / 2, edge + size * .95 - extent));
  const bounds = [
    clamp(x + w / 2, left, frameWidth, w * scale),
    clamp(y + h / 2, top, frameHeight, h * scale),
    w * scale, h * scale,
  ] as const;

  return <JoinLens lens={lens} label={'Magnify ' + screen.alt}
    detail={{ ...screen, src, sourceWidth, canvas: [left, top, frameWidth, frameHeight], focus: [screen.focus] }}
    areas={[{ bounds, content:
      <button type="button" className="hx-magnified" onClick={lens.hide} aria-label="Close detail">
        <PortfolioImage src={src} alt={screen.alt} original width={2562} height={1532}
          style={{ width: sourceWidth / w * 100 + '%', left: -x / w * 100 + '%', top: -y / h * 100 + '%' }} />
      </button>,
    }]} />;
}
