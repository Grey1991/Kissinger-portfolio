import { noteScreen } from './nootee-study';

const lunchScreen = (name: string) => '/jr food court/jr hi-fis/' + name + '.png';

export const deviceStories = {
  nootee: [
    {
      id: 'library', screen: noteScreen('Study'),
      alt: 'Study folder with lecture notes, a journal and an assignment checklist',
      notes: [
        ['One folder, two layouts', 'The laptop shows notes side by side. On a phone, the same cards stack for scrolling.'],
        ['Scan by colour', 'Blue labels mark written notes. Orange picks out the checklist.'],
      ],
    },
    {
      id: 'lecture', screen: noteScreen('Lecture Notes'),
      alt: 'Lecture Notes editor with its folder, formatting tools and a yellow note',
      notes: [
        ['Room to write', 'I kept the folder tree on the laptop and tucked it away on the phone.'],
        ['A note within a note', 'The yellow square keeps four study methods easy to find in a long lecture.'],
      ],
    },
  ],
  jrfood: [
    {
      id: 'pizza', screen: lunchScreen('Searched Places'), second: lunchScreen('Searched Items'),
      alt: 'Pizza results by restaurant and by dish',
      notes: [
        ['One search, two views', 'Switch from Places to Items without typing “Pizza” again.'],
        ['Compare dishes', 'Each result pairs the price with the restaurant and rating.'],
      ],
    },
    {
      id: 'table', screen: lunchScreen('My Shopping Cart Page -- Dine in'), second: '/jr food court/Select Seat Page 2.png',
      alt: 'Dine-in cart and table picker with table 6 selected',
      notes: [
        ['Plan a visit', 'I put scheduling in the dine-in cart so staff can book a table with lunch.'],
        ['Check the table', 'Table 6 appears on the map and in the booking details before confirmation.'],
      ],
    },
  ],
} as const;
