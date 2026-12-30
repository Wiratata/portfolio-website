import { useEffect, useState } from 'react';
import { hiddenRepos, repoSnapshot } from '../data/projects';

// One request per visit. GitHub allows 60 unauthenticated requests an hour per
// address, so the language comes from the list itself, not a call per repo.
const merge = (live) => {
  const visible = live.filter((repo) => !hiddenRepos.includes(repo.name));
  const known = repoSnapshot.map((saved) => visible.find((repo) => repo.name === saved.name) ?? saved);
  const added = visible.filter((repo) => !repoSnapshot.some((saved) => saved.name === repo.name));
  return [...known, ...added];
};

export const useGitHubRepos = (username) => {
  const [repos, setRepos] = useState(repoSnapshot);

  useEffect(() => {
    const controller = new AbortController();
    const cacheKey = `github_repos_v2_${username}`;

    const load = async () => {
      try {
        const cached = sessionStorage.getItem(cacheKey);
        if (cached) {
          setRepos(merge(JSON.parse(cached)));
          return;
        }
        const response = await fetch(
          `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`,
          { signal: controller.signal },
        );
        if (!response.ok) return;
        const live = (await response.json()).map(({ name, description, language, homepage, fork, html_url }) => (
          { name, description, language, homepage, fork, html_url }
        ));
        sessionStorage.setItem(cacheKey, JSON.stringify(live));
        setRepos(merge(live));
      } catch {
        // Offline, blocked or aborted: the snapshot stays on screen.
      }
    };

    load();
    return () => controller.abort();
  }, [username]);

  return repos;
};
