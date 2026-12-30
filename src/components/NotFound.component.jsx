import { Link } from 'react-router-dom';
import Character from './Character.component';
import { usePageTitle } from '../hooks/usePageTitle';

const NotFound = () => {
  usePageTitle('Page not found');
  return (
    <div className="shell pt-[8svh]">
      <h1 className="statement">Page not <span className="inline-face"><Character asleep /></span> found.</h1>
      <p className="mt-14 text-xl">That link is broken, or the page has moved.</p>
      <Link to="/" className="btn btn-solid mt-6">Go to the home page</Link>
    </div>
  );
};

export default NotFound;
