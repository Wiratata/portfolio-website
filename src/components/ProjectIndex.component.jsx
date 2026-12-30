import { useRef, useState } from 'react';
import { cover } from '../data/projects';

// Every project as one line. With a mouse, its thumbnail follows the cursor.
const ProjectIndex = ({ projects, onPlay }) => {
  const [hovered, setHovered] = useState(null);
  const peekRef = useRef(null);

  const follow = ({ clientX, clientY, pointerType }) => {
    if (pointerType !== 'mouse' || !peekRef.current) return;
    const { offsetWidth, offsetHeight } = peekRef.current;
    const x = Math.min(clientX + 24, window.innerWidth - offsetWidth - 16);
    const y = Math.min(Math.max(clientY - offsetHeight / 2, 80), window.innerHeight - offsetHeight - 16);
    peekRef.current.style.transform = `translate(${x}px, ${y}px)`;
  };

  return (
    <div onPointerMove={follow} onPointerLeave={() => setHovered(null)}>
      <div className="grid grid-cols-[1fr_auto] gap-(--gap) pb-2 text-soft md:grid-cols-12" aria-hidden="true">
        <span className="md:col-span-6">Project</span><span className="max-md:hidden md:col-span-3">Type</span><span className="max-md:hidden md:col-span-2">Tools</span><span className="text-right">Year</span>
      </div>
      <ul className="rows border-t border-line">
        {projects.map((project) => (
          <li key={project.id} className="border-b border-line">
            <button
              type="button"
              onClick={() => onPlay(project)}
              onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHovered(project); }}
              className="row grid min-h-12 w-full grid-cols-[1fr_auto] items-center gap-(--gap) py-2.5 text-left leading-snug md:grid-cols-12"
            >
              <span className="text-lg font-medium md:col-span-6"><span className="sr-only">Play </span>{project.title}</span>
              <span className="max-md:hidden md:col-span-3">{project.kind}</span>
              <span className="fact max-md:hidden md:col-span-2">{project.tools}</span>
              <span className="fact text-right">{project.year}</span>
            </button>
          </li>
        ))}
      </ul>
      <img ref={peekRef} src={cover(hovered ?? projects[0], true)} alt="" className="peek" style={{ visibility: hovered ? 'visible' : 'hidden' }} />
    </div>
  );
};

export default ProjectIndex;
