import { wireStages } from '../../data/surfguard-study';
import { PortfolioImage } from '../ui/PortfolioImage';

const artwork = '/surfguard/process/';

export function SurfGuardWireframe() {
  return <div className="sg-development">
    <h3 className="case-study-heading">Flows &amp; wireframes</h3>
    <p className="story-lead">How can club staff check a member’s identity without losing their place in the results? I separated the quick check from the full record.</p>
    <div className="sg-exploration">
      <figure>
        <h4>Early sketches</h4>
        <div>
          <PortfolioImage src={artwork + 'layout-sketches.png'} alt="Paper sketch of an action-first dashboard, a member list with a side panel, and a warning above two club cards." width={1536} height={1024} sizes="(max-width:760px) 100vw, 55vw" draggable={false}/>
        </div>
        <figcaption>Put requests above the charts, keep the list beside Quick View and leave the warning above the club cards.</figcaption>
      </figure>
      <figure>
        <h4>Member lookup flow</h4>
        <div>
          <PortfolioImage original src={artwork + 'flow.png'} alt="From the Menu, choose Find a Member to open Member Search. Check the person in Quick View. If they match, open Member Details. Otherwise return to Member Search to refine the results." width={1230} height={1284} draggable={false}/>
        </div>
        <figcaption>A wrong match takes staff back to the filtered list. A confirmed match opens Member Details.</figcaption>
      </figure>
    </div>
    <section className="sg-frames" aria-labelledby="sg-frames-title">
      <h4 id="sg-frames-title">Low-fi wireframes</h4>
      <p>Sketches and wireframes reconstructed from the SurfGuard designs.</p>
      <ol aria-label="Member lookup">
        {wireStages.map(({ title, decision, file, alt }, i) => <li key={file}>
          <figure>
            <div>
              <span aria-hidden="true">0{i + 1} &nbsp;/&nbsp; {title}</span>
              <PortfolioImage original src={artwork + file + '.png'} alt={alt} width={1920} height={1208} draggable={false}/>
            </div>
            <figcaption><strong>{title}</strong>{decision}</figcaption>
          </figure>
        </li>)}
      </ol>
    </section>
    <h4 className="sg-comparison-title">Original screens &amp; redesigns</h4>
  </div>;
}
