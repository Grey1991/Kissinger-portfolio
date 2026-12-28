import { deviceStories } from '../../data/device-stories';
import { NoteLaptop } from './nootee/NoteLaptop';
import { noteScreen } from '../../data/nootee-study';
import { PortfolioImage } from '../ui/PortfolioImage';
import '../../styles/device-stories.css';

type Story = (typeof deviceStories)[keyof typeof deviceStories][number];

// The window coordinates use the 720-wide NooTee and 430-wide JR artboards.
// Keep each detail tied to its full export, including on high-density displays.
export function Detail({ src, box: [x, y, width, height], className, preview = false }: {
  src: string; box: [number, number, number, number]; className?: string; preview?: boolean;
}) {
  const base = src.startsWith('/nootee/') ? 720 : 430;
  return <span className={`device-window ${className ?? ''}`} style={{ aspectRatio: width / height }}>
    <picture>
      {base === 720 && !preview && <source media="(min-width: 760px)" srcSet={encodeURI(src)} />}
      <PortfolioImage src={src} alt="" sizes="(max-width: 600px) 440px, 740px"
        loading={base === 430 ? 'eager' : 'lazy'}
        {...(base === 430 && { width: 430, height: 932 })}
        style={{ width: (base / width * 100) + '%', left: (-x / width * 100) + '%', top: (-y / height * 100) + '%' }} />
    </picture>
  </span>;
}

export function PocketNotes({ folder }: { folder: boolean }) {
  const library = noteScreen('Study');
  const editor = noteScreen('Lecture Notes');
  return <div className="pocket-notes">
    <div className="pocket-bar">
      <Detail src={library} box={[18,18,105,22]} />
      <Detail src={library} box={[668,18,33,33]} />
    </div>
    {folder ? <>
      <Detail src={library} box={[242,23,282,24]} />
      <Detail src={library} box={[252,90,153,195]} />
      <Detail src={library} box={[252,312,153,195]} />
    </> : <>
      <Detail src={editor} box={[270,113,312,24]} />
      <Detail src={editor} box={[271,153,124,22]} />
      <span className="pocket-text">Lecture notes are a written record of information presented during a lecture or class. They can include a summary of the main points discussed, key definitions and formulas, examples, and animations that the lecturer uses to illustrate key concepts.</span>
      <Detail src={editor} box={[273,297,100,100]} />
    </>}
  </div>;
}

function Highlights({ story }: { story: Story }) {
  const { screen } = story;
  switch (story.id) {
    case 'library': return <>
      <Detail className="detail-a" src={screen} box={[260,98,67,18]} />
      <Detail className="detail-b" src={screen} box={[260,320,103,18]} />
    </>;
    case 'lecture': return <>
      <Detail className="detail-a" src={screen} box={[269,110,157,27]} />
      <Detail className="detail-b" src={screen} box={[273,297,100,100]} />
    </>;
    case 'pizza': return <>
      <Detail className="detail-a" src={screen} box={[0,108,430,37]} />
      <Detail className="detail-b" src={story.second} box={[14,160,401,139]} />
    </>;
    case 'table': return <>
      <Detail className="detail-a" src={screen} box={[12,761,405,49]} />
      <Detail className="detail-b" src={story.second} box={[225,677,188,68]} />
    </>;
  }
}

export function DeviceStories({ project }: { project: keyof typeof deviceStories }) {
  return <div className="device-stories">
    {deviceStories[project].map(story => (
      <figure className={`device-scene is-${story.id}`} key={story.id} data-case-motion="visual">
        <div className="device-stage" role="img" aria-label={story.alt}>
          {'second' in story
            ? <div className="device-main product-phone">
                <PortfolioImage src={story.screen} alt="" sizes="(max-width: 640px) 40vw, 260px" />
              </div>
            : <NoteLaptop className="device-main" src={story.screen} name={story.id === 'library' ? 'Study' : 'Lecture notes'}/>}
          <div className="device-other product-phone">
            {'second' in story
              ? <PortfolioImage src={story.second} alt="" sizes="(max-width: 640px) 40vw, 260px" />
              : <PocketNotes folder={story.id === 'library'} />}
          </div>
          <Highlights story={story} />
        </div>
        <figcaption>
          {story.notes.map(([label, text]) => <span key={label}><strong>{label}</strong>{text}</span>)}
        </figcaption>
      </figure>
    ))}
  </div>;
}
