import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { TbMenu2, TbX, TbSearch, TbArrowUpRight } from 'react-icons/tb';
import face from '../../assets/tejas-face.webp';
import resume from '../../assets/TejasManeResume.pdf';
import './Header.css';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about/', label: 'About' },
  { to: '/blogs/', label: 'Writing' },
  { to: '/contact/', label: 'Contact' },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header className={`site-header${open ? ' open' : ''}`}>
      <div className="wrap header-row">
        <Link to="/" className="header-brand" onClick={() => setOpen(false)}>
          <img src={face} alt="" width="40" height="40" />
          <span>Tejas Mane</span>
        </Link>

        <nav id="site-nav" className="header-nav" aria-label="Main navigation">
          {NAV_ITEMS.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className="header-link"
              aria-current={pathname === to ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
          <a href={resume} target="_blank" rel="noopener noreferrer" className="header-link">
            Resume <TbArrowUpRight aria-hidden="true" />
          </a>
        </nav>

        <button
          type="button"
          className="header-icon"
          aria-label="Search the site"
          title="Search (Ctrl or ⌘ + K)"
          onClick={() => window.dispatchEvent(new Event('open-command-palette'))}
        >
          <TbSearch aria-hidden="true" />
        </button>
        <button
          type="button"
          className="header-icon header-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <TbX aria-hidden="true" /> : <TbMenu2 aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
};

export default Header;
