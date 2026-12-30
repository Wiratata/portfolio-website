import { useEffect, useRef } from 'react';
import { cover } from '../data/projects';

// Native <dialog>: Escape, focus trapping and returning focus come for free.
const VideoDialog = ({ project, onClose }) => {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!project || !dialog) return;
    if (!dialog.open) dialog.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => { document.documentElement.style.overflow = ''; };
  }, [project]);

  return (
    <dialog
      ref={ref}
      className="player"
      aria-label={project ? `${project.title} video` : undefined}
      onClose={onClose}
      onClick={(event) => { if (event.target === event.currentTarget) ref.current.close(); }}
    >
      {project && (
        <>
          <div className="mb-3 flex items-center justify-between gap-4">
            <p className="text-xl font-medium">{project.title} <span className="block text-base font-normal opacity-80">{project.tools}</span></p>
            <button type="button" className="btn shrink-0 bg-white text-black hover:bg-neutral-300" onClick={() => ref.current.close()}>Close</button>
          </div>
          <iframe
            className="aspect-video w-full bg-black bg-cover bg-center"
            style={{ backgroundImage: `url(${cover(project)})` }}
            src={`https://www.youtube-nocookie.com/embed/${project.id}?autoplay=1&rel=0`}
            title={project.title}
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </>
      )}
    </dialog>
  );
};

export default VideoDialog;
