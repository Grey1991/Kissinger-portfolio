import { Frame, Maximize2 } from 'lucide-react';
import { PortfolioImage } from '../ui/PortfolioImage';

type Props = {
  name: string;
  screen: 'edit' | 'pending' | 'history' | 'a' | 'a-return' | 'b';
  mobile?: boolean;
  onInspect: (src: string) => void;
};

export function SlsDesignFrame({ name, screen, mobile = false, onInspect }: Props) {
  const device = mobile ? 'Mobile' : 'Desktop';
  const src = `/slshub/profile-frames/${screen}-${device.toLowerCase()}.svg`;
  return <button type="button" className={`design-frame ${mobile ? 'phone-frame' : 'desktop-frame'}`}
    aria-label={`Enlarge ${device} wireframe, ${name}`} onClick={() => onInspect(src)}>
    <span><Frame size={12} aria-hidden="true"/>{device}{!mobile && <span className="frame-name">/ {name}</span>}<Maximize2 size={12} aria-hidden="true"/></span>
    <PortfolioImage original src={src} alt={`${name} on ${device}`} width={mobile ? 360 : 1120} height={mobile ? 744 : 738}/>
  </button>;
}
