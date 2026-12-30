import { Link } from 'react-router-dom';

const ArrowLink = ({ to, down = false, children }) => {
  const Tag = down ? 'a' : Link;
  return (
    <Tag {...(down ? { href: to } : { to })} className={`arrow-link ${down ? 'is-down' : ''}`}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10.5" />
        <path d={down ? 'M12 7.5v9m-3.5-3.500 3.500 3.500 3.500-3.500' : 'M7.500 12h9m-3.500-3.500 3.500 3.500-3.500 3.500'} />
      </svg>
      <span>{children}</span>
    </Tag>
  );
};

export default ArrowLink;
