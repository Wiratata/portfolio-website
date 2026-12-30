const outside = { target: '_blank', rel: 'noopener noreferrer' };

// Names GitHub runs together, spelled out for reading.
const titles = { TheBowCourseRegistration: 'The Bow Course Registration', ConnectFour: 'Connect Four', SafetyStart: 'Safety Start' };

// Two per row. An odd last card takes the full width.
const RepoList = ({ repos }) => (
  <ul className="cols">
    {repos.map((repo) => {
      const name = titles[repo.name] ?? repo.name.replaceAll('-', ' ');
      return (
        <li key={repo.name} className="panel flex flex-col p-6 sm:p-8 md:col-span-6 md:last:odd:col-span-12 lg:min-h-64">
          <h3 className="text-2xl leading-tight tracking-tight wrap-anywhere lg:text-3xl">{name}</h3>
          {repo.description && <p className="mt-3 max-w-[52ch] text-soft">{repo.description}</p>}
          <div className="mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-3 pt-8">
            <p className="fact text-soft">{[repo.language, repo.fork && 'Forked repository'].filter(Boolean).join(', ')}</p>
            <p className="flex gap-2">
              {repo.homepage && <a className="btn btn-solid" href={repo.homepage} {...outside} aria-label={`${name}, live site`}>Live site</a>}
              <a className="btn bg-bg" href={repo.html_url} {...outside} aria-label={`${name}, source code`}>Source</a>
            </p>
          </div>
        </li>
      );
    })}
  </ul>
);

export default RepoList;
