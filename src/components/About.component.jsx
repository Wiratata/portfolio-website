import Character from './Character.component';
import FactList from './FactList.component';
import { career } from '../data/career';
import { usePageTitle } from '../hooks/usePageTitle';

const facts = [
  ['Experience', '10+ years in motion design'],
  ['Projects', '100+ led at Sphoe Studio'],
  ['Route so far', 'Jakarta to Calgary'],
];

const beliefs = [
  'Great user experiences happen when design and development work in harmony.',
  'Every animation should serve a purpose, not just look pretty.',
  'Learning never stops; the best projects teach you something new.',
  'Clear communication turns good ideas into great outcomes.',
];

const About = () => {
  usePageTitle('About');

  return (
    <>
      <section className="shell pt-[8svh]">
        <div className="relative">
          <div className="orb left-0 grid place-items-center overflow-hidden max-md:relative max-md:top-0 max-md:mb-6 max-md:w-40 md:left-auto md:right-0 md:-top-[1vw] md:w-[calc((100%-2*var(--gap))/3)]">
            <div className="w-[82%] translate-y-[9%]"><Character alt="Cartoon portrait of Wiranata in big square glasses" /></div>
          </div>
          <h1 className="statement relative">I started in <br className="max-md:hidden" />motion and kept <br className="max-md:hidden" />going into code.</h1>
        </div>
      </section>

      <section className="shell section cols gap-y-8">
        <p className="title md:col-span-9">What I enjoy most about motion design is bringing ideas to life. <span className="text-soft">For me, good design is not just about making things look nice, but also about making people feel connected to the story.</span></p>
        <FactList rows={facts} className="mt-4 self-start md:col-span-6 md:mr-[6%] md:mt-10" />
        <div className="mt-4 max-w-[62ch] space-y-5 text-lg md:col-span-6 md:mt-10">
          <p>I’ve been working in motion graphics and video editing for more than 10 years. Most of my experience comes from creating animations, promotional videos and branded content for different clients and industries. I’ve worked with people from different parts of the world as a freelancer, and built my own small studio, Sphoe Studio.</p>
          <p>As I took on more digital and interactive projects, I didn’t just want to animate interfaces anymore. I wanted to understand how to build them too. That’s one of the reasons I moved to Calgary and started studying Software Development at Bow Valley College.</p>
          <p>I still love working in After Effects and editing videos, and I also enjoy building websites with React and Node.js. I like understanding both the creative and technical side of a project.</p>
        </div>
      </section>

      <section className="shell section">
        <h2 className="title mb-8">Experience</h2>
        <ul className="border-t border-line">
          {career.map((job) => (
            <li key={job.id} className="border-b border-line">
              <details className="group">
                <summary className="grid min-h-12 list-none grid-cols-[1fr_auto] items-baseline gap-x-(--gap) py-3.5 leading-snug md:grid-cols-12 [&::-webkit-details-marker]:hidden">
                  <span className="text-lg font-medium md:col-span-6">{job.title}</span>
                  <span className="text-soft max-md:row-start-2 md:col-span-3 md:text-ink">{job.place}</span>
                  <span className="flex items-baseline justify-between gap-3 max-md:contents md:col-span-3">
                    <span className="fact text-soft max-md:col-span-2 max-md:row-start-3">{job.period}</span>
                    <svg viewBox="0 0 24 24" className="size-4 shrink-0 self-center transition-transform duration-300 ease-(--ease) group-open:rotate-45 max-md:col-start-2 max-md:row-start-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M12 4v16M4 12h16" /></svg>
                  </span>
                </summary>
                <div className="cols pb-7 pt-1">
                  <p className="text-soft md:col-span-6">{job.location}</p>
                  <ul className="max-w-[62ch] space-y-1.5 md:col-span-6">
                    {job.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>
                </div>
              </details>
            </li>
          ))}
        </ul>
      </section>

      <section className="shell section">
        <h2 className="title mb-8">What I believe</h2>
        <ul className="notes grid gap-(--gap) sm:grid-cols-2 sm:pb-12 lg:grid-cols-4">
          {beliefs.map((belief) => <li key={belief} className="panel p-6 text-xl font-medium leading-snug lg:min-h-64">{belief}</li>)}
        </ul>
      </section>
    </>
  );
};

export default About;
