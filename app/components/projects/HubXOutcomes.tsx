import { deliveredWorkspaces, fieldSpecification, reportChecks } from '../../data/hubx';
import { EnlargeIcon } from '../ui/EnlargeIcon';
import { PortfolioImage } from '../ui/PortfolioImage';
import '../../styles/hubx-outcomes.css';

type Props = { title: string; onInspect: (src: string) => void };

export function HubXValidation({ title, onInspect }: Props) {
  return <div className="hx-spec">
    <div className="hx-intro">
      <h3 className="case-study-heading">{title}</h3>
      <p data-case-motion="copy">I checked two reasons a control might be disabled. A currency rule can fix its value, or an earlier choice can unlock it.</p>
    </div>
    <section>
      <h4 data-case-motion="title">A fixed value stays visible</h4>
      <div className="hx-proof">
        <figure>
          <button type="button" onClick={() => onInspect(fieldSpecification)} aria-label="Enlarge the Confluence field rules">
            <PortfolioImage original src={fieldSpecification} alt="Confluence rules for DigitsField and its allowed values" />
            <EnlargeIcon />
          </button>
          <figcaption><strong>Handoff</strong> I specified two decimal places for fiat currencies and a choice of 0–8 for non-fiat currencies.</figcaption>
        </figure>
        <figure>
          <button type="button" onClick={() => onInspect('/hubx/range/group-currency.png')} aria-label="Enlarge the group currency form">
            <PortfolioImage original width={2562} height={1532} src="/hubx/range/group-currency.png" alt="USD selected in the Currency field with Digits disabled at 2" />
            <EnlargeIcon />
          </button>
          <figcaption><strong>QA check</strong> With USD selected, operators can verify the value of 2 but cannot change it.</figcaption>
        </figure>
      </div>
    </section>
    <section className="hx-report-check">
      <h4 data-case-motion="title">Email settings depend on a statement</h4>
      <p data-case-motion="copy">I kept the reporting options in view and enabled each one only when its prerequisite was in place.</p>
      <ol>
        {reportChecks.map(({ file, title, detail, alt }, i) => {
          const src = '/hubx/range/' + file + '.png';
          return <li key={file}>
            <figure>
              <button type="button" aria-label={'Enlarge ' + title} onClick={() => onInspect(src)}>
                <PortfolioImage original src={src} width={2562} height={1532} alt={alt} />
                <EnlargeIcon />
              </button>
              <figcaption><strong><span aria-hidden="true">0{i + 1}</span>{title}</strong>{detail}</figcaption>
            </figure>
          </li>;
        })}
      </ol>
    </section>
  </div>;
}

export function HubXReflection({ title, onInspect }: Props) {
  return <div className="hx-close">
    <div className="hx-delivered">
      {deliveredWorkspaces.map(({ src, title, detail }) => <figure key={src}>
        <button type="button" onClick={() => onInspect(src)} aria-label={'Enlarge ' + title}>
          <PortfolioImage original src={src} alt={title} />
          <EnlargeIcon />
        </button>
        <figcaption><strong>{title}</strong>{detail}</figcaption>
      </figure>)}
    </div>
    <div className="hx-split">
      <h3 className="case-study-heading">{title}</h3>
      <div>
        <article data-case-motion="card">
          <h4>Where an extra step earns its place</h4>
          <p>I let operators enter holiday hours once for several servers. For a weekly schedule, I kept a review step so they could catch a change to Sunday trading before it went live.</p>
        </article>
        <article data-case-motion="card">
          <h4>Two meanings of a grey field</h4>
          <p>A grey field could mean “fixed” or “waiting for a choice”. Pairing the field with its rule gave engineering and QA a way to tell those states apart.</p>
        </article>
      </div>
    </div>
  </div>;
}
