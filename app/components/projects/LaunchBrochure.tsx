'use client';

import { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ArrowRight, Minus, Plus, X } from 'lucide-react';
import { useAccessibleDialog } from '../../hooks/useAccessibleDialog';
import { PortfolioImage } from '../ui/PortfolioImage';
import { EnlargeIcon } from '../ui/EnlargeIcon';
import { BrochureArt, BrochureStack, FlagWave } from './BrochureArt';
import { brochurePages as pages, guideLabels as labels, shortcuts } from '../../data/sls-brochure';

import '../../styles/launch-brochure.css';

const loginScene = '/studio/sls-login-front-view.webp';

function Panel({ page }: { page: number }) {
  return <div className={'fold-panel fold-' + page}>
    <div className="fold-paper">
      <header>
        <span>
          {page === 0 && <span className="fold-mark"><PortfolioImage src={loginScene} original alt="" /></span>}
          {page === 0 ? 'Surf Life Saving Australia' : 'SLS Hub'}
        </span>
        <span>{page ? labels[page] : 'Field guide'}</span>
      </header>
      {page === 0 && <>
        <div className="fold-photo"><PortfolioImage src="/slshub/Selected Screens /2FA Verification. png.png" alt="" original /></div>
        <div className="fold-cover-title"><b>SLS Hub</b><em>Getting started</em></div>
        <div className="fold-desk">
          <div className="fold-laptop"><PortfolioImage src={loginScene} original alt="SLS Hub sign-in on a laptop" /></div>
        </div>
        <FlagWave/>
        <footer>Member &amp; club guide</footer>
      </>}
      {page === 1 && <>
        <h3>Your day<br/>at a glance.</h3>
        <p>Check notifications, pending requests and upcoming patrols on your Dashboard.</p>
        <div className="fold-dashboard">
          <BrochureArt name="dark" />
          <BrochureArt name="light" />
          <BrochureArt name="mobile" />
        </div>
        <p>Each widget shows live information. Follow its link to open the full record. Switch between light and dark mode in your user menu.</p>
      </>}
      {page === 2 && <>
        <h3>Find your<br/>club tools.</h3>
        <p>SLS Hub replaces the Members Area. Manage your membership and access all your club applications in one place.</p>
        <BrochureArt name="apps" />
        <h4>Open Applications</h4>
        <p>Look under <strong>Recently Used</strong> for a familiar tool. To find another one, browse <strong>All Applications</strong> and select its tile.</p>
      </>}
      {page === 3 && <>
        <h3>Where to look.</h3>
        <div className="fold-menus">
          <BrochureArt name="more" />
          <BrochureArt name="settings" />
          <BrochureArt name="account" />
        </div>
        <p><strong>Settings</strong> · Configure notifications for the alerts you need. Club admins can update the state logo in the Hub header.</p>
        <p><strong>More</strong> · Find shortcuts to memberships, patrols and other tools.</p>
        <p><strong>User menu</strong> · Check your details, change your password, switch themes or sign out. Admin tools depend on your permissions.</p>
      </>}
      {page === 4 && <>
        <h3>Forms &amp; lists.</h3>
        <div className="fold-records">
          <BrochureArt name="profile" />
          <BrochureArt name="tracker" />
          <BrochureArt name="phones" />
        </div>
        <p><strong>Forms</strong> · Fields are grouped by topic. Expand the section you need and collapse it when you’re done.</p>
        <p><strong>Lists</strong> · Use filters to narrow the results, or search by name or keyword. Check <strong>History</strong> to follow a submitted request.</p>
      </>}
      {page === 5 && <>
        <h3>Submit a form.</h3>
        <p>Choose who the form is for, select the club and pick a form. Check each section and attach any supporting documents.</p>
        <BrochureArt name="submit" />
        <h4>Shortcuts under More</h4>
        <dl>{shortcuts.map(([task, link]) => <div key={link}><dt>{task}</dt><dd>{link}</dd></div>)}</dl>
      </>}
      {page > 0 && <footer><span>Member &amp; club guide</span><span>0{page}</span></footer>}
    </div>
  </div>;
}

// These same two spreads supply the PDF and the full-page previews.
function PrintSpreads() {
  return <div className="fold-print">
    {[0, 3].map(start => (
      <div key={start} className="fold-spread">
        {[start, start + 1, start + 2].map(i => <Panel key={labels[i]} page={i} />)}
      </div>
    ))}
  </div>;
}

const zoomLevels = [1, 1.5, 2, 3];

function BrochureReader({ close }: { close: () => void }) {
  const [page, setPage] = useState(0);
  const [zoom, setZoom] = useState(0);
  const dialog = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const touchStart = useRef<number | null>(null);
  useAccessibleDialog(dialog, true, close);

  function turn(next: number) {
    if (page === next || !pages[next]) return;
    setPage(next);
    viewport.current?.scrollTo(0, 0);
  }

  return <div ref={dialog} role="dialog" aria-modal="true" aria-label="SLS Hub launch brochure" className="fold-reader"
    onClick={event => { if (event.target === event.currentTarget) close(); }}
    onKeyDown={event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        turn(page + (event.key === 'ArrowLeft' ? -1 : 1));
      }
    }}>
    <div className="fold-toolbar">
      <strong>Launch Brochure</strong>
      <a href="/slshub/SLS-Hub-Guide.pdf" target="_blank" rel="noreferrer">Open PDF ↗</a>
      <button aria-label="Close brochure" type="button" onClick={close}><X size={19}/></button>
    </div>
    <div ref={viewport} className="fold-viewport" tabIndex={0} aria-label="Brochure pages"
      onTouchStart={event => {
        touchStart.current = !zoom && event.touches.length === 1 ? event.touches[0].clientX : null;
      }}
      onTouchEnd={event => {
        if (touchStart.current === null) return;
        const dx = event.changedTouches[0].clientX - touchStart.current;
        if (Math.abs(dx) > 50) turn(page + (dx < 0 ? 1 : -1));
        touchStart.current = null;
      }}>
      <div className="fold-pages" style={{ width: 100 * zoomLevels[zoom] + '%' }}>
        {pages.map(({ src, alt }, i) => (
          <PortfolioImage key={src} src={src} alt={alt} original loading="eager" draggable={false}
            aria-hidden={i !== page} style={{ transform: 'translateX(' + (i - page) * 100 + '%)' }}/>
        ))}
      </div>
    </div>
    <div className="fold-toolbar fold-tools">
      <button type="button" aria-label="Previous page" disabled={page === 0} onClick={() => turn(page - 1)}><ArrowLeft size={18}/></button>
      <span aria-live="polite">{page + 1} / {pages.length}</span>
      <button type="button" aria-label="Next page" disabled={page === pages.length - 1} onClick={() => turn(page + 1)}><ArrowRight size={18}/></button>
      <button type="button" aria-label="Zoom out" disabled={!zoom} onClick={() => setZoom(zoom - 1)}><Minus size={17}/></button>
      <button type="button" aria-label="Fit page" onClick={() => setZoom(0)}>{zoom ? zoomLevels[zoom] * 100 + '%' : 'Fit'}</button>
      <button type="button" aria-label="Zoom in" disabled={zoom === zoomLevels.length - 1} onClick={() => setZoom(zoom + 1)}><Plus size={17}/></button>
    </div>
    <PrintSpreads/>
  </div>;
}

export function LaunchBrochure() {
  const [open, setOpen] = useState(false);
  return <>
    <button type="button" className="fold-preview" aria-label="Read the SLS Hub launch brochure" onClick={() => setOpen(true)}>
      <BrochureStack/>
      <EnlargeIcon/>
    </button>
    {open && createPortal(<BrochureReader close={() => setOpen(false)}/>, document.body)}
  </>;
}
