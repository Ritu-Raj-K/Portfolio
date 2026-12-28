import { useState, useEffect } from 'react';
import { FiMenu, FiX, FiFileText, FiArrowUpRight } from 'react-icons/fi';
import useScrollSpy from '../../hooks/useScrollSpy';
import './Navbar.css';

const sectionIds = [
  'home',
  'about',
  'expertise',
  'experience',
  'skills',
  'projects',
  'certifications',
  'contact',
];

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const active = useScrollSpy(sectionIds, 100);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const scrollTo = (href) => {
    setMenuOpen(false);
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__container">
        {/* Brand Logo */}
        <a
          href="#home"
          className="navbar__logo"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('#home');
          }}
        >
          <span className="navbar__logo-mark">RK</span>
          <span className="navbar__logo-info">
            <span className="navbar__logo-name">Rituraj Kumar</span>
            <span className="navbar__logo-sub">Full Stack · AI/ML</span>
          </span>
        </a>

        {/* Desktop Links */}
        <nav className="navbar__nav" aria-label="Primary navigation">
          <ul className="navbar__links">
            {navLinks.map((link) => {
              const isActive = active === link.href.replace('#', '');
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Desktop Actions */}
        <div className="navbar__actions">
          <a
            href="/Resume_Rituraj_Kumar.html"
            target="_blank"
            rel="noopener noreferrer"
            className="navbar__resume"
            title="View Resume"
          >
            <FiFileText size={13} /> Resume
          </a>
          <a href="mailto:riturajkumar.dev@gmail.com" className="navbar__cta">
            Hire Me <FiArrowUpRight size={13} />
          </a>
        </div>

        {/* Hamburger */}
        <button
          type="button"
          className="navbar__hamburger"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
        </button>
      </div>

      {/* Subtle Scroll Progress Hairline */}
      <div className="navbar__progress" aria-hidden="true">
        <div className="navbar__progress-bar" style={{ width: `${progress}%` }} />
      </div>

      {/* Mobile Drawer */}
      <div className={`navbar__mobile ${menuOpen ? 'navbar__mobile--open' : ''}`}>
        <div className="navbar__mobile-inner">
          {navLinks.map((link) => {
            const isActive = active === link.href.replace('#', '');
            return (
              <a
                key={link.href}
                href={link.href}
                className={`navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                }}
              >
                {link.label}
              </a>
            );
          })}
          <div className="navbar__mobile-actions">
            <a
              href="/Resume_Rituraj_Kumar.html"
              target="_blank"
              rel="noopener noreferrer"
              className="navbar__mobile-resume"
              onClick={() => setMenuOpen(false)}
            >
              <FiFileText size={14} /> Resume
            </a>
            <a
              href="mailto:riturajkumar.dev@gmail.com"
              className="navbar__mobile-cta"
              onClick={() => setMenuOpen(false)}
            >
              Hire Me <FiArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
