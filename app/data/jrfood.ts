export type LunchData = {
  role: { features: { title: string; desc: string }[] };
  'research-personas': {images: {src: string}[]};
  'define-solutions': {roadmapSteps: {title: string; description: string}[]};
  'lowfi-carousel': {steps: {title: string; text: string; image: string}[]};
  'logo-img': {src: string};
  'hifi-section': {steps: { image: string }[]};
  'final-polish-gallery': {images: string[]};
  'outcomes-video': {src: string};
};

export type LunchProps = {
  data: LunchData;
  inspect: (src: string) => void;
  navigate: (id: string) => void;
  onLightboxChange: (open: boolean) => void;
};

const screen = (name: string) => '/jr food court/screens/' + name + '.webp';
export const lunch = {
  start: '/jr food court/jr hi-fis/Initial page.png',
  home: screen('home'),
  places: screen('places'),
  items: screen('items'),
  dine: screen('cart-dine-in'),
  take: screen('cart-takeaway'),
  seats: '/jr food court/Select Seat Page 2.png',
  floor: '/jr food court/Select Seats Page 1.png',
  seating: screen('seating'),
  receipt: screen('receipt'),
  orders: screen('orders'),
};

export const personas = [
  {
    name: 'Zoe', role: 'HR specialist',
    need: 'Zoe’s lunch break changes from day to day. If she can’t find a seat, she has to pack it up and eat at her desk.',
    decision: 'Let her book a table from the cart.',
  },
  {
    name: 'Adam', role: 'Product manager',
    need: 'Adam brings lunch from home. He needs a seat, but the ordering steps get in his way.',
    decision: 'Give Tables its own place in the navigation.',
  },
];

export const paths = [
  {
    name: 'Ordering lunch', start: 'Zoe', entry: 'Home', action: 'Select a dish',
    choices: [['Take away', 'Confirm order'], ['Dine in', 'Choose table']],
    finish: ['Check out', 'Place order', 'Collect', 'Review'],
    note: 'Takeaway skips the table picker. Both routes lead to payment and order status.',
    destination: 'cart-choice',
  },
  {
    name: 'Bringing lunch', start: 'Adam', entry: 'Tables', action: 'Select capacity',
    choices: [['Pick a table', 'Table number'], ['Select date', 'Time slot']],
    finish: ['Review', 'Confirm', 'Dine in', 'Rate visit'],
    note: 'A table booking only needs a party size, table and time. No cart or payment required.',
    destination: 'testing',
  },
];

export const colours = [
  ['#C64E2F', 'Actions'], ['#FEBC1F', 'Ratings'], ['#FDEDEE', 'Welcome'], ['#F1F2F2', 'Canvas'],
];

const finalScreens = [
  ['/jr food court/jr hi-fis/Log in Page.png', 'Sign-in options'],
  ['/jr food court/jr hi-fis/Log in Page-1.png', 'Email sign-in'],
  [lunch.start, 'Welcome'],
  [lunch.home, 'Home'],
  [screen('search'), 'Search history'],
  [lunch.places, 'Pizza places'],
  [lunch.items, 'Pizza by dish'],
  [screen('restaurant'), 'Restaurant search'],
  [screen('menu'), 'Restaurant menu'],
  [screen('reviews'), 'Reviews'],
  [screen('dish'), 'Mini Hot Pot'],
  [screen('portion'), 'Portion size'],
  [screen('dining'), 'Dining preference'],
  [screen('added'), 'Added to cart'],
  [screen('countdown'), 'Cart countdown'],
  [lunch.take, 'Takeaway cart'],
  [screen('cart-switch'), 'Change dining preference'],
  [lunch.dine, 'Dine-in cart'],
  [screen('available'), 'Available tables'],
  [lunch.seating, 'Table 6 selected'],
  [screen('checkout'), 'Checkout'],
  [screen('payment'), 'Payment options'],
  [lunch.receipt, 'Order placed'],
  [lunch.orders, 'My orders'],
  [screen('account'), 'Account'],
];

export const jrScreenImages = finalScreens.map(([src]) => src);
export const screenNames = finalScreens.map(([, label]) => label);
