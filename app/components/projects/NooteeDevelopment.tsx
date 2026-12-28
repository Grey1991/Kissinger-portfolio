import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { drafts, noteScreen, paths, controlDetails, type InspectNote, type StudyData } from '../../data/nootee-study';
import { PortfolioImage } from '../ui/PortfolioImage';
import { Detail } from './DeviceStories';
import { NoteAnatomy } from './nootee/NoteAnatomy';
import '../../styles/nootee-development.css';

type Props = { data: StudyData; inspect: InspectNote };
const sketches = '/nootee/Sketches.png';

function FlowTree({ path }: {path: typeof paths[number]}) {
  return <section className="nt-flow" data-case-motion="visual">
    <h4>{path.name}</h4>
    <span>{path.start}</span>
    <ul>{path.branches.map(({label, routes}) =>
      <li key={label}>
        <strong>{label}</strong>
        <ul>{routes.map(route =>
          <li key={route.join('-')}>{route.map(step => <span key={step}>{step}</span>)}</li>)}</ul>
      </li>)}</ul>
  </section>;
}

export function NooteeProcess() {
  return <div className="nt-study">
    <h3 className="case-study-heading">From wireframes to the workspace</h3>
    <div className="nt-trees">
      {paths.map(path => <FlowTree key={path.name} path={path}/>)}
    </div>
    <div className="device-stories nt-layouts">
      {drafts.map(({name, screen, x, y, detail, caption}) =>
        <figure key={name} data-case-motion="visual">
          <div className="nt-layout-study" role="img" aria-label={name + ' wireframe with the final control enlarged'}>
            <div className="nt-wire">
              <PortfolioImage original src={sketches} alt="" style={{left:-x/428*100+'%',top:-y/254*100+'%'}}/>
            </div>
            <Detail src={noteScreen(screen)} box={detail} className="nt-control" preview/>
          </div>
          <figcaption><strong>{name}</strong>{caption}</figcaption>
        </figure>)}
    </div>
  </div>;
}

function DesignFiles({ data, inspect }: Props) {
  const link = (label:string, src:string) =>
    <button key={src} type="button" onClick={()=>inspect(src)}>{label} <ArrowUpRight size={14}/></button>;
  return <details className="nt-notes" data-case-motion="copy">
    <summary>Original flows, wireframes &amp; feature studies <ChevronDown size={18}/></summary>
    <div className="nt-file-list">
      {data.flow.flows.map(({title,src}) => link(title, src))}
      {link('Wireframes', sketches)}
    </div>
    <div className="nt-file-list">
      {data.features.interactiveFeatures.map(feature => link(feature.title, feature.image))}
    </div>
  </details>;
}

export function NooteeDecisions(props: Props) {
  return <div className="nt-study">
    <h3 className="case-study-heading">What stays within reach?</h3>
    <p className="story-lead">On a laptop, the sidebar stays beside the editor. On a phone, I moved folders into the menu and kept filters next to search.</p>
    <NoteAnatomy/>
    <div className="nt-extras">
      {controlDetails.map(({index, name, caption, width, crop:[x,y,w,h]}) =>
        <article key={name} data-case-motion="card">
          <div className="nt-crop" style={{aspectRatio:w/h}}>
            <PortfolioImage original src={props.data.features.interactiveFeatures[index].image} alt=""
              style={{width:width/w*100+'%',left:-x/w*100+'%',top:-y/h*100+'%'}}/>
          </div>
          <strong>{name}</strong>
          <p>{caption}</p>
        </article>)}
    </div>
    <DesignFiles {...props}/>
  </div>;
}
