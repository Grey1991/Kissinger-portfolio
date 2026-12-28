import { lunch, type LunchProps } from '../../../data/jrfood';
import { Detail } from '../DeviceStories';
import { PortfolioImage } from '../../ui/PortfolioImage';

type DeviceProps = Pick<LunchProps,'inspect'> & {src: string; alt: string; className?: string};

export function Phone({src, alt, inspect, className=''}: DeviceProps) {
  return <button type="button" className={'jr-phone '+className} onClick={()=>inspect(src)} aria-label={'Enlarge '+alt}>
    <PortfolioImage original={src.endsWith('.svg')} src={src} alt={alt} sizes="(max-width: 600px) 65vw, 300px"/>
  </button>;
}

export function LunchTesting({inspect}: LunchProps) {
  return <>
    <header className="jr-intro">
      <h3 data-case-motion="title">Which table did I book?</h3>
      <p data-case-motion="copy">In usability tests, people could see open seats on the plan but struggled to tell where they would sit. I traded a view of the room for a table number they could check before confirming.</p>
    </header>
    <div className="jr-compare">
      <figure>
        <Phone src={lunch.floor} alt="First seat picker with 32 available seats on a floor plan" inspect={inspect}/>
        <figcaption>
          <h4>V1 · Floor plan</h4>
          <Detail src={lunch.floor} box={[253,77,166,38]}/>
          <p>The map shows 32 open seats. The form asks for a time and party size, but leaves the table unclear.</p>
        </figcaption>
      </figure>
      <figure>
        <Phone src={lunch.seats} alt="Revised two-seat table view with table 6 selected for 12:00 to 12:45" inspect={inspect}/>
        <figcaption>
          <h4>V2 · Numbered tables</h4>
          <Detail src={lunch.seats} box={[234,606,180,140]}/>
          <p>Filter by capacity, pick table 6 and check the same number beside the time slot before booking.</p>
        </figcaption>
      </figure>
    </div>
  </>;
}

const homeDetails = [
  {label:'Find a dish', copy:'Search by restaurant or food. Category icons offer a starting point when lunch is still undecided.', box:[16,56,398,46]},
  {label:'Order again', copy:'The last purchase sits under the restaurant photo, above the top-rated list.', box:[15,510,192,148]},
  {label:'Book a table', copy:'Tables sits beside Home. Adam can skip the menu entirely.', box:[18,838,394,63]},
] as const;

export function LunchScreens({inspect}: LunchProps) {
  return <div className="jr-scenes">
    <figure className="jr-home jr-scene">
      <Phone src={lunch.home} alt="JR home screen with search, Order again and Tables" inspect={inspect}/>
      {homeDetails.map(({label,copy,box}, i)=>
        <div key={label} className={'jr-tip jr-tip-'+(i+1)}>
          <Detail src={lunch.home} box={[...box]}/>
          <h4><b>{i+1}</b>{label}</h4>
          <p>{copy}</p>
        </div>
      )}
    </figure>
    <figure className="jr-pair jr-pizza jr-scene">
      <Phone src={lunch.places} alt="Pizza results by restaurant with ratings and offers" className="jr-left" inspect={inspect}/>
      <Phone src={lunch.items} alt="Pizza results by dish with restaurant names and prices" className="jr-right" inspect={inspect}/>
      <div className="jr-tip jr-a">
        <Detail src={lunch.places} box={[16,113,398,44]}/>
        <h4>One search, two views</h4>
        <p>Keep “Pizza” in the search field when switching from restaurants to dishes.</p>
      </div>
      <div className="jr-tip jr-b">
        <Detail src={lunch.items} box={[16,181,398,145]}/>
        <h4>Compare dishes</h4>
        <p>Each result shows the price, restaurant and rating together.</p>
      </div>
    </figure>
    <figure id="cart-choice" tabIndex={-1} aria-label="Dining in and taking lunch away" className="jr-pair jr-cart jr-scene">
      <Phone src={lunch.dine} alt="Dine-in cart with Choose a table" className="jr-left" inspect={inspect}/>
      <Phone src={lunch.take} alt="Takeaway cart with Review order" className="jr-right" inspect={inspect}/>
      <div className="jr-tip jr-a">
        <Detail src={lunch.dine} box={[115,762,200,50]}/>
        <h4>Eating in</h4>
        <p>For Zoe, the dine-in cart leads to a time slot and table before payment.</p>
      </div>
      <div className="jr-tip jr-b">
        <Detail src={lunch.take} box={[115,762,200,50]}/>
        <h4>Taking lunch away</h4>
        <p>Zoe can switch to takeaway in the cart and skip the table booking.</p>
      </div>
    </figure>
    <figure className="jr-split jr-status" id="final-polish">
      <article>
        <h3>Is lunch ready?</h3>
        <p>The receipt confirms payment. In My orders, Zoe can match the same number to the kitchen’s latest update.</p>
        <Detail src={lunch.orders} box={[16,128,398,208]}/>
      </article>
      <div className="jr-status-phones">
        <Phone src={lunch.receipt} alt="Order 1234567890 placed, with a preparation message" inspect={inspect}/>
        <Phone src={lunch.orders} alt="My Orders showing Preparing, Cancelled and Complete" inspect={inspect}/>
      </div>
    </figure>
  </div>;
}
