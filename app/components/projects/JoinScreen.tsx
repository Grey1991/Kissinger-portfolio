import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Box, Comparison, JoinDetail } from '../../data/member-join-comparison';
import { EnlargeIcon } from '../ui/EnlargeIcon';
import { PortfolioImage } from '../ui/PortfolioImage';

export type Inspect = { onInspect: (src: string) => void };

export function position({canvas: [left, top, w, h]}: JoinDetail, [x,y,width,height]: Box) {
  return { left: (x-left)/w*100+'%', top: (y-top)/h*100+'%', width: width/w*100+'%', height: height/h*100+'%' };
}

export function JoinScreen({ detail, onInspect, children, lens }: Inspect & { detail: JoinDetail; lens?: ReactNode; children?: ReactNode }) {
  const [x,y,w,h] = detail.canvas;
  return <div className="mj-screen">
    <button type="button" className="mj-crop-label" aria-label={'Enlarge full screen · ' + detail.label}
      onClick={() => onInspect(detail.src)}>{detail.label}<EnlargeIcon/></button>
    <div className="mj-frame" style={{aspectRatio:w+'/'+h}}>
      <button type="button" className="mj-original" aria-label={'View original · ' + detail.label}
        onClick={() => onInspect(detail.src)}>
        <PortfolioImage original src={detail.src} alt={detail.alt}
          style={{ width: detail.sourceWidth/w*100+'%', left: -x/w*100+'%', top: -y/h*100+'%' }}/>
      </button>
      {children && <div className="mj-overlay">{children}</div>}
      {lens ?? detail.focus.map((rect,i) => <span key={i} aria-hidden="true" className="mj-outline" style={position(detail,rect)}/>)}
    </div>
  </div>;
}

export function ComparisonRow({ row, onInspect, original, lens, children }: Inspect & {
  row: Comparison; lens?: ReactNode; original?: ReactNode; children: ReactNode;
}) {
  return <section className="mj-comparison">
    <div className="mj-origin" data-case-motion="copy">
      <h4>{row.task}</h4>
      <p>{row.decision}</p>
      <JoinScreen detail={row.from} lens={lens} onInspect={onInspect}>{original}</JoinScreen>
      {row.source && <a href={row.source} target="_blank" rel="noopener noreferrer" aria-label={'Original guide · ' + row.task}>
        Original guide <ArrowUpRight size={13} aria-hidden="true"/></a>}
    </div>
    <div className="mj-revision" data-case-motion="visual">{children}</div>
  </section>;
}
