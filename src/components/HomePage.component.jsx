import { useState } from 'react';
import ArrowLink from './ArrowLink.component';
import Character from './Character.component';
import FactList from './FactList.component';
import InlineReel from './InlineReel.component';
import ProjectCard from './ProjectCard.component';
import RepoList from './RepoList.component';
import Showreel from './Showreel.component';
import VideoDialog from './VideoDialog.component';
import { featuredProjects, showreel } from '../data/projects';
import { skills } from '../data/career';
import { useGitHubRepos } from '../hooks/useGitHubRepos';
import { usePageTitle } from '../hooks/usePageTitle';

const Home = () => {
  usePageTitle();
  const [playing, setPlaying] = useState(null);
  const repos = useGitHubRepos('wiratata');
  const playReel = () => setPlaying(showreel);

  return (
    <>
      <section className="shell flex flex-col justify-between gap-12 pb-14 pt-[8svh] md:min-h-[calc(100svh-var(--header))] md:gap-16 md:pb-10">
        <h1 className="statement">
          I’m Wiranata. <span className="inline-face"><Character /></span> <br className="max-md:hidden" />I&nbsp;make motion <InlineReel onPlay={playReel} /> <br className="max-md:hidden" />and build websites.
        </h1>
        <div className="cols items-end gap-y-8">
          <p className="max-w-[34ch] md:col-span-3 md:col-start-4">Motion designer and front-end developer in Calgary, with more than 10 years in motion.</p>
          <div className="flex gap-12 md:contents">
            <div className="md:col-span-3"><ArrowLink to="#selected" down>Selected<br />work</ArrowLink></div>
            <div className="md:col-span-3"><ArrowLink to="/about">More<br />about me</ArrowLink></div>
          </div>
        </div>
      </section>

      <Showreel />

      <section id="selected" className="shell section">
        <h2 className="title mb-8">Selected work</h2>
        <div className="works">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} onPlay={setPlaying} />
          ))}
          <div className="works-end"><ArrowLink to="/portfolio">All motion<br />work</ArrowLink></div>
        </div>
      </section>

      <section className="shell section">
        <div className="cols mb-10 items-end gap-y-8 md:mb-14">
          <h2 className="title md:col-span-6 md:col-start-4">I used to hand over the design. <span className="text-soft">Now I’m learning to build it too.</span></h2>
          <div className="md:col-span-3"><ArrowLink to="/portfolio?view=code">All code<br />projects</ArrowLink></div>
        </div>
        <RepoList repos={repos.slice(0, 2)} />
      </section>

      <section className="shell section">
        <div className="cols gap-y-10">
          <h2 className="title md:col-span-3">Tools</h2>
          <FactList className="md:col-span-9" rows={skills.map(({ name, items }) => [name, items.join(', ')])} />
        </div>
      </section>

      <VideoDialog project={playing} onClose={() => setPlaying(null)} />
    </>
  );
};

export default Home;
