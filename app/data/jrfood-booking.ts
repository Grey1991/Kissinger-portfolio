import { lunch } from './jrfood';

const booking = '/jr food court/booking/';

export const platforms = [
  {
    platform: 'iOS', source: 'Refined design', device: 'ios',
    screen: lunch.seating, alt: 'iOS table picker with table 6 selected for one guest at noon',
    slot: booking + 'ios-slot.svg', height: 214,
    slotAlt: 'Proposed iOS time wheel with 12:00 to 12:45 selected',
    heading: 'Time wheel', note: 'The wheel keeps the chosen time centred as Adam scrolls.',
  },
  {
    platform: 'Android', source: 'Later adaptation', device: 'android',
    screen: booking + 'android-seating.svg', alt: 'Android table picker with the same guest, table and time, outlined fields and a Tables navigation indicator',
    slot: booking + 'android-slot.svg', height: 256,
    slotAlt: 'Proposed Android single-choice dialog showing three 45-minute slots',
    heading: 'Single-choice dialog', note: 'Adam can compare slots. Back keeps his original time.',
  },
];

export const reservation = {
  allocation: booking + 'seat-allocation.svg',
  review: booking + 'review-seat.svg',
  confirmation: booking + 'confirmed-seat.svg',
};

export const bookingChanges = [
  {
    src: booking + 'no-slots.svg', title: 'Lunch rush',
    alt: 'No seats at noon. Other times include 12:45 and 13:30.',
    note: 'Show the next openings so Adam can decide whether to wait.',
  },
  {
    src: booking + 'table-taken.svg', title: 'Last seat taken',
    alt: 'Table 6 filled up before confirmation. Table 9 is free at noon.',
    note: 'Suggest table 9 with the same time and party size.',
  },
  {
    src: booking + 'edit-slot.svg', title: 'Rescheduling',
    alt: 'Move table 6 to 12:45 or keep the original booking at noon.',
    note: 'Hold the original seat until the new booking is confirmed.',
  },
  {
    src: booking + 'seat-released.svg', title: 'Missed check-in',
    alt: 'The seat is released at 12:10 with a direct link to find another.',
    note: 'Allow ten minutes for delays, then free the seat for someone else.',
  },
];
