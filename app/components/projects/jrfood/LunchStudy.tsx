import { ArrowDown, ArrowDownRight } from 'lucide-react';
import { Detail } from '../DeviceStories';
import { PortfolioImage } from '../../ui/PortfolioImage';
import { lunch, personas, type LunchProps } from '../../../data/jrfood';
import { LunchFlows, LunchStyle } from './LunchDevelopment';
import { LunchTesting, LunchScreens } from './LunchScreens';
import { LunchPlatforms, LunchBooking, LunchRecovery } from './LunchBookings';
import { Wireframes, Prototype } from './LunchGallery';
import '../../../styles/jrfood.css';
import '../../../styles/jrfood-screens.css';
import '../../../styles/jrfood-gallery.css';
import '../../../styles/jrfood-booking.css';

type OpeningProps = Pick<LunchProps, 'inspect' | 'navigate'> & {
  project: { title: string; details: { role: string; platform: string; year: string } };
};

export function LunchOpening({ project: {title, details}, inspect, navigate }: OpeningProps) {
  return <section id="case-overview" className="case-opening jr-cover" tabIndex={-1} aria-label={title + ' overview'}>
    <div className="sls-opening-stage">
      <header>
        <h2>{title}</h2>
        <dl>
          <div><dt>Main Role</dt><dd>{details.role}</dd></div>
          <div><dt>Platform</dt><dd>{details.platform}</dd></div>
          <div><dt>Year</dt><dd>{details.year}</dd></div>
        </dl>
        <button type="button" onClick={()=>navigate('final-screens')}>Explore the design <ArrowDown size={16}/></button>
      </header>
      <button className="jr-mascot" type="button" onClick={()=>inspect(lunch.start)} aria-label="Enlarge the JR Food Court welcome screen">
        <Detail src={lunch.start} box={[0,376,430,411]}/>
      </button>
    </div>
  </section>;
}

function Overview({data, inspect}: LunchProps) {
  return <>
    <div className="jr-split jr-overview">
      <div data-case-motion="visual" className="jr-collage" role="img"
        aria-label="JR Food Court search, lunch categories, repeat order, table booking and collection status">
        <Detail src={lunch.home} box={[16,56,398,46]}/>
        <Detail src={lunch.home} box={[31,273,216,74]}/>
        <Detail src={lunch.home} box={[15,510,192,96]}/>
        <Detail src={lunch.seating} box={[218,573,202,175]}/>
        <Detail src={lunch.orders} box={[16,128,398,208]}/>
        <Detail src={lunch.dine} box={[89,762,252,50]}/>
      </div>
      <article>
        <h3 data-case-motion="title">Project Overview</h3>
        <p data-case-motion="copy">JR Academy planned ten food vendors and one shared dining room for its new Sydney office. Staff risked spending their break queuing for lunch, only to find every table taken.</p>
        <p data-case-motion="copy">How could someone order ahead, check when lunch was ready and find a seat before leaving their desk?</p>
      </article>
    </div>
    <div id="role" className="jr-split jr-role">
      <article>
        <h3 data-case-motion="title">My Role</h3>
        <p data-case-motion="copy">I led the service design from staff interviews to a mobile prototype in Adobe XD, with the brand artwork in Illustrator.</p>
        <dl>{data.role.features.map(({title, desc})=><div data-case-motion="card" key={title}><dt>{title}</dt><dd>{desc}</dd></div>)}</dl>
      </article>
      <button className="jr-art" type="button" data-case-motion="visual" onClick={()=>inspect('/jr food court/process/JR-Landing-img-mv2.avif')}>
        <PortfolioImage original src="/jr food court/process/JR-Landing-img-mv2.avif" width={1280} height={741}
          alt="Original JR cover showing the welcome screen and both sign-in options"/>
      </button>
    </div>
  </>;
}

function Research({data, inspect}: LunchProps) {
  return <>
    <header className="jr-intro">
      <h3 data-case-motion="title">Who needs a table?</h3>
      <p data-case-motion="copy">I reviewed ordering apps, interviewed staff and surveyed JR Academy employees. They valued a quick lunch and a guaranteed seat more than a longer menu.</p>
    </header>
    <div id="research-personas" className="jr-personas">
      {data['research-personas'].images.map(({src},i)=>{
        const person = personas[i];
        return <figure key={src}>
          <figcaption>
            <h4>{person.name}<span>{person.role}</span></h4>
            <p>{person.need}</p>
            <strong><ArrowDownRight size={17} aria-hidden="true"/>{person.decision}</strong>
          </figcaption>
          <button className="jr-art" type="button" onClick={()=>inspect(src)}>
            <PortfolioImage original src={src} alt={person.name + '’s persona, goals, frustrations and needs'} width={738} height={800}/>
          </button>
        </figure>;
      })}
    </div>
    <div className="jr-strategy" id="define">
      <h3 data-case-motion="title">The lunch rush</h3>
      <p data-case-motion="copy">Staff lost time choosing a meal, waiting for it and finding a table. I prioritised ordering, booking and order status in the prototype. Alerts, signage and feedback were part of the wider service plan.</p>
      <ol id="define-solutions">{data['define-solutions'].roadmapSteps.map((item,i)=>
        <li data-case-motion="card" key={item.title}><b>0{i+1}</b><h4>{item.title}</h4><p>{item.description}</p></li>
      )}</ol>
    </div>
  </>;
}

function WrapUp({ data, inspect }: LunchProps) {
  const image = data['hifi-section'].steps[1].image;
  return <div className="jr-split jr-wrap">
    <button type="button" className="jr-art" data-case-motion="visual" onClick={()=>inspect(image)}>
      <PortfolioImage original width={1089} height={800} src={image} alt="Mini Hot Pot cart confirmation in a hand-held phone mockup"/>
    </button>
    <article>
      <h3 data-case-motion="title">Project Wrap-up</h3>
      <p data-case-motion="copy">I designed the lunch service for iOS and Android, from pre-ordering to collection. I revisited the Android layout, shared seating and the ordering screens for this case study.</p>
      <p data-case-motion="copy">The key decision was giving Tables its own place on Home. Zoe can reserve a seat as she orders. Adam can book one without buying lunch.</p>
    </article>
  </div>;
}

const chapters = {
  'case-context': Overview, research: Research, flow: LunchFlows, iterations: Wireframes, logo: LunchStyle,
  'jr-platforms': LunchPlatforms, testing: LunchTesting, 'jr-booking': LunchBooking, 'jr-recovery': LunchRecovery,
  'hifi-section': LunchScreens, 'final-polish-gallery': Prototype, 'final-ui': WrapUp,
};

export function LunchStudy({section, ...props}: Omit<LunchProps, 'data'> & {
  section: {id: keyof typeof chapters; data: LunchProps['data']};
}) {
  const Chapter = chapters[section.id];
  return <Chapter {...props} data={section.data}/>;
}
