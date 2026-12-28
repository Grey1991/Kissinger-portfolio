import { featuredScreen, workflows, riskNotes } from '../../data/hubx';
import { EnlargeIcon } from '../ui/EnlargeIcon';
import { PortfolioImage } from '../ui/PortfolioImage';
import '../../styles/hubx-research.css';

function EmpathyMap() {
  return <section className="hx-map" aria-label="Empathy map">
    <header data-case-motion="copy">
      <h4>Empathy map</h4>
      <p>Inferred from the recorded HubX workflows.</p>
    </header>
    <div className="hx-board">
      <div className="hx-operator" data-case-motion="visual">
        <strong>Brokerage risk operator</strong>
        <span>MT4 &amp; MT5</span>
      </div>
      {riskNotes.map(({ lens, notes }) =>
        <section key={lens} className="hx-quadrant" data-lens={lens}>
          <h5 data-case-motion="copy">{lens}</h5>
          <ul>
            {notes.map(note => <li key={note} data-case-motion="card">{note}</li>)}
          </ul>
        </section>
      )}
    </div>
  </section>;
}

type Props = { title: string; onInspect: (src: string) => void };

export function HubXResearch({ title, onInspect }: Props) {
  return <div className="hx-research">
    <div className="hx-intro">
      <h3 className="case-study-heading">{title}</h3>
      <p data-case-motion="copy">Updating servers one by one invites omissions. A bulk edit can spread one mistake. I mapped where operators need to check the scope.</p>
    </div>
    <EmpathyMap />
    <section className="hx-priorities">
      <h4 data-case-motion="title">Four design priorities</h4>
      <ol>
        {workflows.map((flow, i) => {
          const { title, need } = flow;
          const { file, alt } = featuredScreen(flow);
          const src = '/hubx/range/' + file + '.png';
          return <li key={title} data-case-motion="card">
            <figure>
              <button type="button" aria-label={'Enlarge ' + alt} onClick={() => onInspect(src)} data-detail={file}>
                <PortfolioImage original src={src} alt={alt} />
                <EnlargeIcon />
              </button>
              <figcaption>
                <h5><span aria-hidden="true">0{i + 1}</span>{title}</h5>
                {need}
              </figcaption>
            </figure>
          </li>;
        })}
      </ol>
    </section>
  </div>;
}
