import { featured, moreWork } from './studio-projects';

type Artwork = { back?: string; backAlt: string; frontAlt: string; frontOriginal?: string };

// Pair the full project artwork with the product detail shown on its home folder.
const artwork: Record<string, Artwork> = {
  slshub: { backAlt: 'Surf lifesavers on patrol', frontAlt: 'Desktop sign-in and mobile member dashboard' },
  surfguard: {
    backAlt: 'Surf lifesavers and the SurfGuard member dashboard',
    frontAlt: 'SurfGuard dashboard and mobile member record against a red and yellow patrol flag',
  },
  memberjoin: { backAlt: 'Member Join on the Surf Life Saving website', frontAlt: 'Club search and individual or family membership options' },
  hubx: {
    back: '/studio/hubx-trade-settings-screen.webp',
    backAlt: 'HubX Add New Symbols form with the Trade tab selected',
    frontAlt: 'HubX Risk Monitor concept showing server exposure on a laptop screen',
  },
  courtcanva: { back: '/courtcanva/v2/angle.png', backAlt: 'CourtCanva Version 2 with the 3D view and size panel open', frontAlt: 'CourtCanva 2.0 court designer on a tablet' },
  surfcom: { back: '/surfcom icems/View Incidents Summary.png', backAlt: 'SurfCom incident dispatch and response queue', frontAlt: 'Incident details, dispatch queue and incoming messages' },
  nootee: { backAlt: 'NooTee workspace and illustrated product screens', frontAlt: 'Lecture notes, sketches and a sticky note' },
  jrfood: { back: '/jr food court/jr hi-fis/Item Detail Select page.png', backAlt: 'JR lunch menu and meal options', frontAlt: 'JR sign-in and ordering home screen' },
};

export function openingPrints(id: string, image?: string) {
  const art = artwork[id];
  const cover = [...featured, ...moreWork].find(item => item.id === id)?.cover;
  const back = art?.back ?? image;
  if (!art || !cover || !back) return null;
  const front = id === 'courtcanva' ? image ?? cover : id === 'nootee' ? '/studio/nootee-notes.webp' : cover;
  return { back, backAlt: art.backAlt, front, frontAlt: art.frontAlt, frontOriginal: art.frontOriginal ?? front };
}
