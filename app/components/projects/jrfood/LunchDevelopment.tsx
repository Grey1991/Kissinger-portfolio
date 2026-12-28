import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { colours, lunch, paths, type LunchProps } from '../../../data/jrfood';
import { PortfolioImage } from '../../ui/PortfolioImage';
import { Detail } from '../DeviceStories';

export function LunchFlows({navigate}: LunchProps) {
  return <div className="jr-flows">{paths.map(path=>
    <article key={path.name}>
      <h3 data-case-motion="title">{path.name}</h3>
      <div className="jr-flow" data-case-motion="visual">
        <div className="jr-entry">
          <b>{path.start}</b><ArrowRight size={15} aria-hidden="true"/>
          <span>{path.entry}</span><span>{path.action}</span>
        </div>
        <div className="jr-branches">{path.choices.map(([a,b])=>
          <div key={a}><span>{a}</span><span>{b}</span></div>)}
        </div>
        <div className="jr-finish">{path.finish.map(step=><span key={step}>{step}</span>)}</div>
      </div>
      <p data-case-motion="copy">{path.note}</p>
      <button type="button" onClick={()=>navigate(path.destination)} className="jr-jump">
        {path.start === 'Zoe' ? 'See the two cart options' : 'See table selection'} <ArrowDownRight size={16} aria-hidden="true"/>
      </button>
    </article>
  )}</div>;
}

export function LunchStyle({data, inspect}: LunchProps) {
  const logo = data['logo-img'].src;
  const development = data['hifi-section'].steps[0].image;
  return <>
    <div className="jr-split jr-logo">
      <article>
        <h3 data-case-motion="title">Visual Identity</h3>
        <p data-case-motion="copy">I kept the horns of the JR Academy mascot and swapped the play symbol for cutlery. The same mark appears on the sign-in and welcome screens.</p>
        <div className="jr-swatches" data-case-motion="visual">
          {colours.map(([colour,label])=><div key={colour}>
            <i style={{backgroundColor:colour}}/><b>{label}</b><span>{colour}</span>
          </div>)}
        </div>
      </article>
      <button className="jr-art" id="logo-img" type="button" onClick={()=>inspect(logo)} data-case-motion="visual">
        <PortfolioImage original width={1181} height={800} src={logo} alt="Logo development from the JR Academy mark to crossed cutlery"/>
      </button>
    </div>
    <div className="jr-split jr-refine">
      <button type="button" className="jr-art" data-case-motion="visual" onClick={()=>inspect(development)}>
        <PortfolioImage original width={1280} height={766} src={development} alt="Side-by-side mockups of the home wireframe and finished home screen"/>
      </button>
      <article>
        <h3 data-case-motion="title">From wireframe to menu</h3>
        <p data-case-motion="copy">I used illustrations for categories and photos for individual meals. A familiar picture makes a previous order easier to spot, while a short label clarifies what’s in it.</p>
        <div className="jr-examples" data-case-motion="visual">
          <Detail src={lunch.home} box={[34,275,364,76]}/>
          <Detail src={lunch.home} box={[15,510,192,148]}/>
          <Detail src={lunch.home} box={[215,510,192,148]}/>
        </div>
      </article>
    </div>
  </>;
}
