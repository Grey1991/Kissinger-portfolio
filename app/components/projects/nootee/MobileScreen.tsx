import { Menu } from 'lucide-react';
import type { CSSProperties } from 'react';
import type { NoteView } from '../../../data/nootee-screens';
import { noteScreen } from '../../../data/nootee-study';

type Board = NoteView['src'];
type Box = [number, number, number, number];

// The XD exports share a 720 × 512 coordinate system. Keep labels, icons and
// handwriting intact. The centre phone gets the high-resolution original.
function Artwork({ board, box: [x, y, w, h], width, className }: {
  board: Board; box: Box; width?: number; className?: string;
}) {
  const src = encodeURI(noteScreen(board));
  const preview = src.replace('nootee%20hi-fi/', 'previews/').replace('.png', '.webp');
  return <span className={`nt-print ${className ?? ''}`} style={{
    '--sheet': `url("${src}")`, '--thumbnail': `url("${preview}")`,
    width: width ? width / 3.9 + 'cqw' : undefined, aspectRatio: w/h,
    backgroundSize: `${72000/w}% ${51200/h}%`,
    backgroundPosition: `${100*x/(720-w)}% ${100*y/(512-h)}%`,
  } as CSSProperties}/>;
}

function Entry({ board }: { board: Board }) {
  const login = board === 'Sign in';
  const fields = login ? [214,261] : [218,266,314];
  return <div className="nt-artboard nt-entry">
    <Artwork board={board} box={[20,23,249,55]} width={189}/>
    {board === 'HomePage' ? <>
      <Artwork board={board} box={[44,144,228,44]} width={332}/>
      <Artwork board={board} box={[252,163,429,349]}/>
      <Artwork board={board} box={[102,225,114,50]} width={242}/>
    </> : <>
      <Artwork board={board} box={[275,81,444,427]} width={login ? 128 : 166}/>
      <Artwork board={board} box={login ? [113,119,72,26] : [108,123,82,26]} width={login ? 102 : 116}/>
      {fields.map(y => <div className="nt-auth-line" key={y}>
        <Artwork board={board} box={[29,y-6,73,12]} width={150}/>
        <span><Artwork board={board} box={[40,y+12,98,15]} width={208}/></span>
      </div>)}
      <div className="nt-auth-buttons">
        <span><Artwork board={board} box={[48,login?315:367,199,21]} width={326}/></span>
        {login && [384,414,444].map(y=><span key={y}><Artwork board={board} box={[66,y+1,162,22]} width={298}/></span>)}
      </div>
    </>}
  </div>;
}

function Find({ filters = false }: {filters?: boolean}) {
  return <div className="nt-phone-query">
    <Artwork board="Dashboard" box={[249,28,34,14]} width={72}/>
    <span><Artwork board={filters ? 'filter' : 'Dashboard'} box={[606,28,14,14]} width={28}/></span>
  </div>;
}

function Filters() {
  return <>
    <Find filters/>
    <div className="nt-facet-list">
      {[[249,29],[345,40],[441,36]].map(([x,w])=><div key={x}>
        <Artwork board="filter" box={[x+1,52,w,13]} width={w*2.15}/>
        <Artwork board="filter" box={[x+70,52,15,14]} width={33}/>
      </div>)}
    </div>
    <div className="nt-month">
      <Artwork board="filter" box={[254,97,134,131]}/>
      <Artwork board="filter" box={[516,102,12,13]} width={31} className="nt-month-next"/>
    </div>
    <div className="nt-apply">
      <Artwork board="filter" box={[543,51,37,15]} width={116}/>
      <Artwork board="filter" box={[584,51,43,15]} width={136}/>
    </div>
  </>;
}

function Study({ board }: {board: Board}) {
  const selecting = board !== 'Study';
  return <>
    <div className="nt-phone-heading">
      <Artwork board="Study" box={[243,26,61,18]} width={122}/>
      {selecting ? <Artwork board={board} box={[536,23,104,24]} width={210}/> :
        <Artwork board="Study" box={[618,26,19,18]} width={36}/>}
    </div>
    {selecting ? <div className="nt-selection">
      <Artwork board={board} box={[252,63,56,13]} width={113}/>
      <Artwork board={board} box={[663,63,33,13]} width={68}/>
    </div> : <Find/>}
    <Artwork className="nt-lecture-card" board={board} box={[251,89,155,197]}/>
    <Artwork board={board} box={[251,312,155,197]}/>
  </>;
}

function Editor({board}: {board: Board}) {
  const lecture = board === 'Lecture Notes';
  return <>
    <div className="nt-phone-heading">
      <Artwork board={board} box={[244,25,101,20]} width={172}/>
      <Artwork board={board} box={[537,24,102,22]} width={182}/>
    </div>
    <Artwork board={board} box={[270,58,164,47]}/>
    <div className="nt-phone-tools"><Artwork board={board} box={[268,116,152,22]}/></div>
    {lecture ? <>
      <Artwork board={board} box={[271,153,122,22]} width={240}/>
      <Artwork board="Study" box={[259,119,140,46]}/>
      <Artwork board="Study" box={[259,251,11,11]} width={24} className="nt-continuation"/>
      <Artwork board={board} box={[273,297,100,100]} width={196}/>
    </> : board === 'Quick Notes' ? <>
      <Artwork board={board} box={[270,140,145,20]}/>
      <Artwork board={board} box={[270,173,153,61]}/>
    </> : <Artwork board={board} box={[270,154,151,109]}/>}
  </>;
}

const panels = {
  Templates: [565,51,115,185], Invite: [590,52,129,188],
  Share: [512,52,128,46], Profile: [573,52,127,86],
  Settings: [538,52,126,86], Save: [539,52,127,86],
} satisfies Record<string, Box>;

function Content({ name, src }: NoteView) {
  switch (name) {
    case 'Dashboard': return <>
      <Find/>
      <div className="nt-shortcuts">
        {[[274,92],[410,92],[546,92],[274,169],[410,169],[546,169]].map(([x,y])=>
          <Artwork key={x+'-'+y} board={src} box={[x,y,125,70]}/>)}
      </div>
      <Artwork board={src} box={[226,260,290,252]} className="nt-sketch"/>
    </>;
    case 'Study': case 'Select notes': case 'Deselect notes': return <Study board={src}/>;
    case 'Quick notes': case 'To-do list': case 'Lecture notes': return <Editor board={src}/>;
    case 'Search': return <>
      <Find/>
      <Artwork board={src} box={[249,50,91,13]} width={176}/>
      {[80,104,128,152].map(y=><div className="nt-recent" key={y}>
        <Artwork board={src} box={[249,y-8,92,16]} width={194}/>
        <Artwork board={src} box={[606,y-8,14,16]} width={30}/>
      </div>)}
      <Artwork board={src} box={[226,260,290,252]} className="nt-sketch"/>
    </>;
    case 'Filters': return <Filters/>;
    case 'Templates': case 'Invite': case 'Share': case 'Profile': case 'Settings': case 'Save':
      return <>
        <Artwork board="Lecture Notes" box={[271,153,122,22]} width={235}/>
        <Artwork board={src} box={panels[name]} className="nt-popover"/>
        {name !== 'Invite' && name !== 'Templates' && <Artwork board="Lecture Notes" box={[273,297,100,100]} width={220}/>}
      </>;
  }
}

function FolderDrawer() {
  return <div className="nt-phone-drawer">
    <div>
      <Artwork board="Study" box={[35,82,166,94]}/>
      <Artwork className="nt-folder-choices" board="Study" box={[35,198,166,66]}/>
      <Artwork board="Study" box={[35,292,166,82]}/>
    </div>
  </div>;
}

export function MobileScreen({ view, foldersOpen }: {view: NoteView; foldersOpen?: boolean}) {
  if (['Landing','Sign in','Sign up'].includes(view.name)) return <Entry board={view.src}/>;
  return <div className="nt-artboard">
    <div className="nt-phone-masthead">
      <span><Menu strokeWidth={1.8}/></span>
      <Artwork board="Study" box={[18,18,105,22]} width={149}/>
      <span><Artwork board="Study" box={[668,18,33,33]} width={42}/></span>
    </div>
    <Content {...view}/>
    {foldersOpen && <FolderDrawer/>}
  </div>;
}
