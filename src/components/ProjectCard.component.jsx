import { cover } from '../data/projects';

// The whole frame is shown, uncropped, so text in the artwork stays readable.
// Size and position come from `.works` in index.css.
const ProjectCard = ({ project, onPlay, eager = false }) => (
  <button type="button" onClick={() => onPlay(project)} className="card relative flex w-full flex-col text-left">
    <span className="thumb aspect-video w-full">
      <img
        src={cover(project)}
        srcSet={`${cover(project, true)} 320w, ${cover(project)} 1280w`}
        sizes="(min-width: 640px) 75vw, 100vw"
        alt=""
        width="1280"
        height="720"
        loading={eager ? 'eager' : 'lazy'}
      />
    </span>
    <span className="caption mt-3 block leading-snug">
      <span className="block font-medium"><span className="sr-only">Play </span>{project.title}</span>
      <span className="block text-soft">{project.kind}</span>
    </span>
  </button>
);

export default ProjectCard;
