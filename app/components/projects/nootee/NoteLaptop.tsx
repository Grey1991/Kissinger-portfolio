import { Search, Wifi } from 'lucide-react';
import { PortfolioImage } from '../../ui/PortfolioImage';
import '../../../styles/nootee-laptop.css';

type Screen = { src: string; name: string };

function MenuBar() {
  return <div className="nt-menu-bar" aria-hidden="true">
    <svg viewBox="0 0 20 23" fill="currentColor">
      <path d="M14.6 0c.1 1.5-.5 2.8-1.4 3.8-.8 1-2.2 1.8-3.6 1.7-.1-1.4.5-2.7 1.4-3.7.9-1 2.4-1.7 3.6-1.8ZM19 7.8a5 5 0 0 0 .8 9.2c-.4 1.1-1 2.3-1.8 3.4-1 1.4-2 2.6-3.6 2.6-1.5 0-2-.9-4.1-.9-1.9 0-2.7.9-4 .9-1.6 0-2.7-1.4-3.8-2.9C.3 17-1.1 11.9 1.1 8.4a6 6 0 0 1 5.1-3c1.6 0 3 1 4.1 1 1 0 2.8-1.2 4.6-1.1 1.3 0 3 .5 4.1 2.5Z"/>
    </svg>
    <b>NooTee</b><span>File</span><span>Edit</span><span>View</span><span>Window</span><span>Help</span>
    <svg className="nt-battery" viewBox="0 0 29 14" fill="currentColor">
      <rect x=".6" y=".6" width="25" height="12.8" rx="3.6" fill="none" stroke="currentColor" strokeWidth="1.2" opacity=".75"/>
      <rect x="2.5" y="2.5" width="18" height="9" rx="1.7"/>
      <path d="M27 4.7a2.4 2.4 0 0 1 0 4.6Z"/>
    </svg>
    <Wifi strokeWidth={2.6}/><Search strokeWidth={2.4}/>
    <svg viewBox="0 0 18 16" fill="currentColor">
      <rect x="1" y="1" width="16" height="5.5" rx="2.75" fill="none" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="4" cy="3.75" r="1.55"/>
      <path fillRule="evenodd" d="M3.5 9h11a3.5 3.5 0 0 1 0 7h-11a3.5 3.5 0 0 1 0-7Zm11 1.3a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4Z"/>
    </svg>
    <span>Tue 10 Jan 9:41 AM</span>
  </div>;
}

export function LaptopDisplay({ src, name }: Screen) {
  return <div className="nt-glass nt-laptop-display" data-view={name}>
    <MenuBar/>
    <div className="nt-app-window">
      <div className="nt-title-bar"><i/>{name}</div>
      <PortfolioImage key={src} className="nt-display-content" src={src} alt=""/>
    </div>
  </div>;
}

export function NoteLaptop({ src, name, className = '' }: Screen & {className?: string}) {
  return <div className={`nt-laptop-frame ${className}`} aria-hidden="true">
    <div className="nt-lid"><LaptopDisplay src={src} name={name}/></div>
    <div className="nt-base"/>
  </div>;
}
