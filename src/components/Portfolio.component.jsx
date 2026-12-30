import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ArrowLink from './ArrowLink.component';
import ProjectCard from './ProjectCard.component';
import ProjectIndex from './ProjectIndex.component';
import RepoList from './RepoList.component';
import VideoDialog from './VideoDialog.component';
import { motionProjects } from '../data/projects';
import { useGitHubRepos } from '../hooks/useGitHubRepos';
import { usePageTitle } from '../hooks/usePageTitle';

const views = [
  { id: 'motion', label: 'Motion', intro: 'Explainers, bumpers and commercials. Many are for PLN, Indonesia’s state electricity company, so expect some Bahasa Indonesia.' },
  { id: 'index', label: 'Motion index', intro: 'Every motion project on one list.' },
  { id: 'code', label: 'Code', intro: <>Group projects, coursework and other builds. <a className="link" href="https://github.com/wiratata" target="_blank" rel="noopener noreferrer">Everything is on GitHub</a>.</> },
];

const Portfolio = () => {
  usePageTitle('Work');
  // The view lives in the URL, so each one can be linked to directly.
  const [params, setParams] = useSearchParams();
  const view = views.find(({ id }) => id === params.get('view')) ?? views[0];
  const [playing, setPlaying] = useState(null);
  const repos = useGitHubRepos('wiratata');

  return (
    <div className="shell pt-[8svh]">
      <h1 className="statement">Ten years of <br className="max-md:hidden" />motion, and the code <br className="max-md:hidden" />I&nbsp;write now.</h1>

      <div className="cols mb-10 mt-16 items-start sm:mt-24">
        <div role="group" aria-label="Type of work" className="flex gap-6 md:col-span-6">
          {views.map(({ id, label }) => (
            <button key={id} type="button" className="tab" aria-pressed={view.id === id} onClick={() => setParams(id === 'motion' ? {} : { view: id }, { replace: true, preventScrollReset: true })}>{label}</button>
          ))}
        </div>
        <p className="max-w-[62ch] md:col-span-6 md:pt-2.5">{view.intro}</p>
      </div>

      {view.id === 'motion' && (
        <div className="works">
          {motionProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} onPlay={setPlaying} eager={i < 2} />
          ))}
          <div className="works-end"><ArrowLink to="/portfolio?view=index">See it all<br />as a list</ArrowLink></div>
        </div>
      )}
      {view.id === 'index' && <ProjectIndex projects={motionProjects} onPlay={setPlaying} />}
      {view.id === 'code' && <RepoList repos={repos} />}

      <VideoDialog project={playing} onClose={() => setPlaying(null)} />
    </div>
  );
};

export default Portfolio;
