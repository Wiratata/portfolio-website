import { Link, useLocation } from 'react-router-dom';
import { EMAIL } from '../data/contact';
import { useCalgaryTime } from '../hooks/useCalgaryTime';

const outside = { target: '_blank', rel: 'noopener noreferrer' };

const Footer = () => {
  const { pathname } = useLocation();
  const time = useCalgaryTime();

  return (
    <footer className="shell section overflow-hidden">
      {!pathname.startsWith('/contact') && (
        <div className="cols mb-24 sm:mb-36">
          <div className="md:col-span-8 md:col-start-4">
          <h2 className="title max-w-[22ch]">Got a project that needs to move? <span className="text-soft">I’m open to freelance and full-time work.</span></h2>
          <Link to="/contact" className="btn btn-solid mt-8">Get in touch</Link>
          </div>
        </div>
      )}
      <div className="cols items-end">
        <p className="leading-snug md:col-span-6 md:pb-2.5"><span className="block text-soft">Calgary, AB</span><span className="fact">{time}</span></p>
        <ul className="flex flex-wrap gap-x-6 md:col-span-6">
          <li><a className="link inline-flex min-h-11 items-center" href={`mailto:${EMAIL}`}>Email</a></li>
          <li><a className="link inline-flex min-h-11 items-center" href="https://github.com/wiratata" {...outside}>GitHub</a></li>
          <li><a className="link inline-flex min-h-11 items-center" href="https://www.youtube.com/@wiranataglitch8176" {...outside}>YouTube</a></li>
        </ul>
      </div>
      <div className="wordmark-box mt-10 sm:mt-14" aria-hidden="true">
        <p className="wordmark">Wiranata</p>
      </div>
    </footer>
  );
};

export default Footer;
