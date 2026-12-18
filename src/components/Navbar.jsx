import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { stations } from '../data/content.js';
import { scrollToId } from '../utils.js';
import RouteProgress from './RouteProgress.jsx';
import { SunIcon, MoonIcon } from './Icons.jsx';

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const { user, isAdmin, logout } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const onHome = pathname === '/';
  const close = () => setOpen(false);

  const goTo = (id) => {
    close();
    if (onHome) scrollToId(id);
    else navigate('/', { state: { scrollTo: id } });
  };

  const handleLogout = async () => {
    close();
    await logout();
    navigate('/');
  };

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link to="/" className="brand-board" onClick={close}>GDGC MSIT Jn.</Link>

        <nav id="nav-menu" className={`nav-menu${open ? ' is-open' : ''}`} aria-label="Main">
          {stations.map((s) => (
            <button key={s.id} type="button" className="nav-link" onClick={() => goTo(s.id)}>
              {s.name}
            </button>
          ))}
          {user ? (
            <>
              <Link className="nav-link" to={isAdmin ? '/admin' : '/my-pass'} onClick={close}>
                {isAdmin ? 'Control room' : 'My pass'}
              </Link>
              <button type="button" className="btn btn-ghost btn-small" onClick={handleLogout}>
                Log out
              </button>
            </>
          ) : (
            <Link className="btn btn-primary btn-small" to="/login" onClick={close}>
              Board now
            </Link>
          )}
        </nav>

        <button
          type="button"
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
        </button>

        <button
          type="button"
          className="nav-burger"
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen(!open)}
        >
          <span className="sr-only">Menu</span>
          <span />
          <span />
          <span />
        </button>
      </div>
      {onHome && <RouteProgress />}
    </header>
  );
}
