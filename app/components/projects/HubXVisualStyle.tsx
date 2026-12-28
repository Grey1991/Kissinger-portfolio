import { hubxPalette, hubxType } from '../../data/hubx-style';
import '../../styles/hubx-style.css';

export function HubXVisualStyle({ title }: { title: string }) {
  return <div className="hx-style">
    <div className="hx-intro">
      <h3 className="case-study-heading">{title}</h3>
      <p data-case-motion="copy">Bold labels separate field names from values. A lighter blue marks the current selection so it stands out from the primary action.</p>
    </div>
    <div className="hx-foundations">
      <section data-case-motion="visual">
        <h4>Typography</h4>
        <div className="hx-type">
          <div><span aria-hidden="true">Aa</span><strong>Arial</strong><span className="hx-numerals">0123456789</span></div>
          <dl>{hubxType.map(([role, weight, size]) =>
            <div key={role}>
              <dt style={{ fontSize: size, fontWeight: weight === 'Bold' ? 700 : 400 }}>{role}</dt>
              <dd>{weight} · {size} px</dd>
            </div>
          )}</dl>
        </div>
      </section>
      <section data-case-motion="visual">
        <h4>Interface colours</h4>
        <dl className="hx-palette">
          {hubxPalette.map(([role, colour]) =>
            <div key={role}>
              <dt><span data-text-colour={role === 'Text' || undefined} style={{ backgroundColor: colour }} />{role}</dt>
              <dd>{colour}</dd>
            </div>
          )}
        </dl>
      </section>
    </div>
  </div>;
}
