import { ZoomIn, ZoomOut } from 'lucide-react';
import { surfScreen, workspaceViews, handoverSteps } from '../../data/surfcom-study';
import { PortfolioImage } from '../ui/PortfolioImage';
import '../../styles/surfcom-incident-preview.css';

const source = surfScreen(workspaceViews[1].image);
type Update = (typeof handoverSteps)[number];

// Coordinates use the original Split view artboard. Each magnifier shares
// the same crop and status as its source, even when the page is resized.
function StatusCrop({ event, log }: { event: Update; log?: boolean }) {
  return <svg viewBox={log ? '1440 75 700 171' : '0 17 700 58'} overflow="hidden">
    <image href={source} width="2148" height="1624"/>
    {log ? <>
      <rect x="1499" y="79" width="636" height="49" fill="#eff6ff"/>
      <text x="1506" y="111" fill="#1e40af"><tspan className="sc-wide">Current </tspan>Status: {event.status}</text>
      <text x="2112" y="111" textAnchor="end" fill="#3158bb">{event.time}</text>
      <rect className="sc-before-dispatch" x="1747" y="171" width="173" height="63" fill="white"/>
    </> : <>
      <rect x="68" y="20" width="619" height="50" fill="#f0fdf4"/>
      <text x="74" y="54" fill="#166534"><tspan className="sc-wide">Last confirmed update: </tspan><tspan className="sc-narrow">Confirmed: </tspan>{event.status}</text>
      <text x="671" y="54" textAnchor="end" fill="#166534">· {event.time}</text>
    </>}
  </svg>;
}

function LateReceipt() {
  return <svg viewBox="0 0 512 105">
    <rect width="512" height="105" fill="#fbfbfc"/>
    <text x="14" y="29" fill="#475569" fontSize="21">15:47 · Received late</text>
    <rect x="14" y="41" width="418" height="53" rx="12" fill="#fcd4bd"/>
    <text x="32" y="76" fill="#201a18" fontSize="25">Ambulance acknowledged</text>
  </svg>;
}

export function IncidentPreview({ event, dispatched, late, zoom, onToggle }: {
  event: Update; dispatched: boolean; late: boolean; zoom: boolean; onToggle: () => void;
}) {
  const target = late ? 'sc-receipt' : dispatched ? 'sc-log' : 'sc-pin';

  return <div className="sc-incident" data-zoom={zoom} data-dispatched={dispatched} data-late={late}>
    <div className="sc-artboard" role="img"
      aria-label={`Bondi Beach incident. Banner and message log show ${event.status} at ${event.time}. Incident open.${late ? ' Late acknowledgement retained in the log.' : ''}`}>
      <PortfolioImage original src={source} alt="" loading="eager"/>
      <svg viewBox="0 0 2148 1624" aria-hidden="true">
        <rect x="54" y="125" width="396" height="55" fill="white"/>
        <rect x="65" y="134" width="351" height="37" rx="7" fill="#dcfce7" stroke="#86efac"/>
        <text x="79" y="160" fill="#166534">Open · {event.status}</text>
        {/* Keep future replies out of the 15:47 view. When the late receipt
            arrives, scroll the original thread up within the log only. */}
        <svg x="1441" y="336" width="698" height="1175" overflow="hidden">
          <rect width="698" height="1175" fill="#fbfbfc"/>
          <g className="sc-thread">
            <image href={source} x="-1441" y="-336" width="2148" height="1624"/>
            <rect x="545" y="1114" width="153" height="186" fill="#fbfbfc"/>
            <rect y="1175" width="698" height="120" fill="#fbfbfc"/>
            <rect className="sc-before-dispatch" y="715" width="698" height="461" fill="#fbfbfc"/>
          </g>
          <svg x="545" y="1114" width="153" height="61" overflow="hidden">
            <image href={source} x="-1986" y="-1450" width="2148" height="1624"/>
          </svg>
        </svg>
      </svg>
      <div className="sc-origin sc-pin"><StatusCrop event={event}/></div>
      <div className="sc-origin sc-log"><StatusCrop event={event} log/></div>
      <div className="sc-origin sc-receipt"><LateReceipt/></div>
      <div key={target} className="sc-magnifiers" aria-hidden="true">
        <span className={`sc-frame ${target}`}/>
        <div className={`sc-lens ${target}`}>
          {late ? <LateReceipt/> : <StatusCrop event={event} log={dispatched}/>}
        </div>
      </div>
    </div>
    <button type="button" aria-label="Magnify status changes" aria-pressed={zoom}
      onClick={onToggle} title={zoom ? 'Show full page' : 'Magnify status changes'}>
      {zoom ? <ZoomOut size={18}/> : <ZoomIn size={18}/>}
    </button>
  </div>;
}
