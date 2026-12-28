import { bookingChanges, platforms, reservation } from '../../../data/jrfood-booking';
import type { LunchProps } from '../../../data/jrfood';
import { PortfolioImage } from '../../ui/PortfolioImage';
import { Phone } from './LunchScreens';

type BookingProps = Pick<LunchProps, 'inspect'>;

function DetailSheet({src, alt, width, height, inspect}: BookingProps & {
  src: string; alt: string; width: number; height: number;
}) {
  return <button type="button" className="jr-art jr-sheet" aria-label={'Enlarge ' + alt} onClick={() => inspect(src)}>
    <PortfolioImage original src={src} alt={alt} width={width} height={height}/>
  </button>;
}

export function LunchPlatforms({inspect}: BookingProps) {
  return <>
    <header className="jr-intro">
      <h3 data-case-motion="title">Booking on iOS and Android</h3>
      <p data-case-motion="copy">I kept table numbers and seat colours consistent. For the same 45-minute slot, I explored a time picker for each platform.</p>
    </header>
    <div className="jr-platforms">
      {platforms.map(({platform, source, screen, alt, device, slot, height, slotAlt, heading, note}) =>
        <figure className={'jr-platform jr-' + device} key={device}>
          <h4>{platform}<span>{source}</span></h4>
          <Phone src={screen} alt={alt} inspect={inspect} className={'jr-' + device + '-phone'}/>
          <figcaption>
            <DetailSheet src={slot} alt={slotAlt} width={284} height={height} inspect={inspect}/>
            <h4>{heading}</h4>
            <p>{note}</p>
          </figcaption>
        </figure>
      )}
    </div>
  </>;
}

export function LunchBooking({inspect}: BookingProps) {
  return <>
    <header className="jr-intro">
      <h3 data-case-motion="title"><span className="jr-concept">V3 · Design exploration</span>One seat or the whole table?</h3>
      <p data-case-motion="copy">Adam brings his own lunch. He picks table 6 for one person from 12:00 to 12:45. Can someone else sit opposite him?</p>
    </header>
    <div className="jr-allocation">
      <figure>
        <DetailSheet src={reservation.allocation} width={316} height={216} inspect={inspect}
          alt="One guest at table 6. A private booking blocks both chairs. Sharing leaves one seat free."/>
        <figcaption>
          <h4>Make sharing optional</h4>
          <p>Booking the whole table gives Adam privacy. Opting in to sharing frees the second seat.</p>
        </figcaption>
      </figure>
      <figure className="jr-review">
        <Phone src={reservation.review} className="jr-android-phone" inspect={inspect}
          alt="Android review of one seat at table 6. Adam opts into sharing and sees the 12:10 check-in deadline before confirming."/>
      </figure>
      <figure>
        <DetailSheet src={reservation.confirmation} width={324} height={336} inspect={inspect}
          alt="Confirmed shared booking at table 6 with a 12:10 check-in deadline and options to edit or cancel"/>
        <figcaption>
          <h4>Show the check-in deadline</h4>
          <p>Adam sees the cut-off before confirming. He can check in, edit or cancel from My bookings.</p>
        </figcaption>
      </figure>
    </div>
  </>;
}

export function LunchRecovery({inspect}: BookingProps) {
  return <>
    <header className="jr-intro">
      <h3 data-case-motion="title"><span className="jr-concept">V3 · Booking scenarios</span>When plans change</h3>
      <p data-case-motion="copy">I kept the booking separate from the order. Adam can change his seat without starting over, and Zoe can cancel hers without losing her meal.</p>
    </header>
    <div className="jr-recovery">
      {bookingChanges.map(({src, title, alt, note}) =>
        <figure key={src}>
          <DetailSheet src={src} alt={alt} width={304} height={226} inspect={inspect}/>
          <figcaption><h4>{title}</h4><p>{note}</p></figcaption>
        </figure>
      )}
    </div>
  </>;
}
