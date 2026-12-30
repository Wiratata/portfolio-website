import { useEffect, useState } from 'react';
import { featuredProjects, thumbnail } from '../data/projects';

// Hard cuts between stills from the featured projects.
const FrameCycle = ({ size, interval = 1400 }) => {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setFrame((current) => (current + 1) % featuredProjects.length), interval);
    return () => clearInterval(timer);
  }, [interval]);

  return featuredProjects.map((project, i) => (
    <img key={project.id} src={thumbnail(project.id, size)} alt="" style={{ opacity: i === frame ? 1 : 0, objectPosition: project.focus }} />
  ));
};

export default FrameCycle;
