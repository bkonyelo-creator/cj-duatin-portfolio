import React, { useEffect, useState } from 'react';
import { navLinks } from '../data/portfolioData';
import ThemeToggle from './UI/ThemeToggle';
import ScrollProgress from './UI/ScrollProgress';

function Navbar({ theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);

      let current = 'home';
      navLinks.forEach((link) => {
        const id = link.href.replace('#', '');
        const section = document.getElementById(id);
        if (section) {
          const top = section.offsetTop - 120;
          if (window.scrollY >= top) {
            current = id;
          }
        }
      });

      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header className={`topbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <div className="nav-left">
          <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>
            Christine<span>Duatin</span>
          </a>
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </div>

        <div className="nav-actions">
          <nav className={`nav-panel ${menuOpen ? 'open' : ''}`} aria-label="Primary navigation">
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    className={activeSection === link.href.replace('#', '') ? 'active' : ''}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            className={`menu-toggle ${menuOpen ? 'open' : ''}`}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
      <ScrollProgress />
    </header>
  );
}

export default React.memo(Navbar);
