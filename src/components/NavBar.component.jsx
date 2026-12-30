import { Link, NavLink } from 'react-router-dom';
import { useTheme } from '../context/theme';

const linkClass = ({ isActive }) => `flex min-h-11 items-center justify-self-start font-medium transition-colors hover:text-ink ${isActive ? 'text-ink' : 'text-soft'}`;

const NavBar = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 h-(--header) bg-bg">
      <nav aria-label="Main" className="shell flex h-full items-center justify-between gap-3 text-base max-[22.5rem]:gap-2 max-[22.5rem]:text-sm md:grid md:grid-cols-4 md:gap-(--gap) md:text-[1.0625rem]">
        <Link to="/" aria-label="Wiranata, home" className="flex min-h-11 items-center justify-self-start font-semibold uppercase tracking-tight md:text-lg">Wiranata</Link>
        <NavLink to="/portfolio" className={linkClass}>Work</NavLink>
        <NavLink to="/about" className={linkClass}>About</NavLink>
        <div className="flex items-center justify-between gap-1">
          <NavLink to="/contact" className={linkClass}>Contact</NavLink>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="-mr-3 grid size-11 shrink-0 place-items-center"
          >
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
              <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default NavBar;
