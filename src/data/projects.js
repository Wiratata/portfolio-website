// Motion work. `year` comes from the delivery date in each video's original
// YouTube title; it is left out where the title has none.
//
// "EveryYay Jenius promo video" (_l_pQ6q6s8k) was removed from this list
// because YouTube returns 404 for it. Add it back once the video is public.
export const motionProjects = [
  { id: 'yWsctG4H5Ss', title: 'Showreel', still: ['maxres1', 'mq1'], kind: 'Motion graphics, 2017 to 2024', tools: 'After Effects, Illustrator, Photoshop, Premiere Pro' },
  { id: 'rpw84PXkAcM', title: 'Elevenia', kind: 'Commercial', tools: 'After Effects' },
  { id: 'spV-A6zlUJc', title: 'Cap Gajah', kind: 'Product showcase', tools: 'After Effects, 3D', year: 2020 },
  { id: '9rP6SHX7oAc', title: 'Telkomtelstra SD-WAN', kind: 'Tech explainer', tools: 'After Effects', year: 2020 },
  { id: 'uw9DfWJ-0oA', title: 'PLN Solid', kind: 'Corporate animation', tools: 'After Effects', year: 2019 },
  { id: 'INbnKnDRZFI', title: 'Daily motion challenges', focus: '88%', kind: 'Compilation', tools: 'After Effects' },
  { id: 'Xf_MDnIehjM', title: 'Edu Summit bumper', kind: 'Event bumper', tools: 'After Effects', year: 2019 },
  { id: '4jXd1qmrVN8', title: 'PLN Kompor Induksi', note: 'Induction stoves', kind: 'Product explainer', tools: 'After Effects, 3D', year: 2019 },
  { id: 'IzCY_UNVUfA', title: 'PLN The New Normal', kind: 'Motion graphics', tools: 'After Effects', year: 2020 },
  { id: '1tM4KM5Y93Q', title: 'PLN Gamification ETD REC', kind: 'Gamification', tools: 'After Effects, Illustrator', year: 2022 },
  { id: 'RHLW57KnWrU', title: 'PLN Identifikasi Bahaya', note: 'Identifying hazards', kind: 'Safety explainer', tools: 'After Effects' },
  { id: '-y_8YlLu1TM', title: 'PLN Pengendalian Risiko', note: 'Controlling risk', kind: 'Safety explainer', tools: 'After Effects' },
  { id: 'FmcnMk1m4Rc', title: 'PLN Daring Induction', note: 'Online induction', kind: 'Training', tools: 'After Effects', year: 2022 },
  { id: 'taBVY-iEHVs', title: 'PLN EAC Covid-19', kind: 'Public service announcement', tools: 'After Effects', year: 2020 },
  { id: 'Shjl8XF9doM', title: 'How to donate', kind: 'Tutorial', tools: 'After Effects', year: 2017 },
];

export const showreel = motionProjects[0];

const byId = (id) => motionProjects.find((project) => project.id === id);
export const featuredProjects = ['INbnKnDRZFI', 'rpw84PXkAcM', 'spV-A6zlUJc', 'uw9DfWJ-0oA', '9rP6SHX7oAc'].map(byId);

// YouTube's own cover for the showreel is an almost black frame, so a project
// can name another still from its video as [large, small].
export const cover = ({ id, still = ['maxresdefault', 'mqdefault'] }, small = false) => thumbnail(id, still[small ? 1 : 0]);
export const thumbnail = (id, size = 'maxresdefault') => `https://img.youtube.com/vi/${id}/${size}.jpg`;

// Repositories that are never listed: coursework and this site itself.
export const hiddenRepos = [
  'Assignment-1-Introduction-to-Web-Programming-',
  'portfolio-website',
  'wiratata.github.io',
];

// Shown straight away, and kept if the GitHub API is down or rate limited.
// Live data replaces these entries by name.
const repo = (name, description, language, homepage = null, fork = false) => ({
  name, description, language, homepage, fork, html_url: `https://github.com/wiratata/${name}`,
});
export const repoSnapshot = [
  repo('Wurivo', 'AI-powered farm task planning and equipment marketplace that helps farmers plan their work and find the right equipment or local service providers.', null),
  repo('Shared-Workspace-Web-App', 'A group project web app that connects remote workers with shared workspaces, like desks or meeting rooms, offered by providers.', 'JavaScript', 'https://shared-workspace-web-app-j0iq.onrender.com'),
  repo('HomeEats', 'Local eatery app for chef and customer', null, null, true),
  repo('ConnectFour', 'A C# console version Connect Four game', null, null, true),
  repo('TheBowCourseRegistration', null, null, 'https://pedromolina1986.github.io/TheBowCourseRegistration/', true),
  repo('SafetyStart', null, 'TypeScript'),
  repo('Canterra-Dental-Website-Redesign', null, null),
  repo('LocaLink', null, null, null, true),
];
