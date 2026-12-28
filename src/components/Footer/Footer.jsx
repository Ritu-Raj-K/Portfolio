import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { SiLeetcode } from 'react-icons/si';
import { FiMail, FiPhone, FiMapPin, FiArrowUp, FiExternalLink } from 'react-icons/fi';
import './Footer.css';

const socials = [
  { icon: FaGithub, href: 'https://github.com/Ritu-Raj-K', label: 'GitHub' },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/ritu-raj-k/', label: 'LinkedIn' },
  { icon: SiLeetcode, href: 'https://leetcode.com/u/Ritu-Raj-K/', label: 'LeetCode' },
  { icon: FaXTwitter, href: 'https://x.com/Raj_Ritu_Kumar', label: 'X (Twitter)' },
  { icon: FaInstagram, href: 'https://www.instagram.com/raj.ritu.kumar', label: 'Instagram' },
  { icon: FiMail, href: 'mailto:riturajkumar.dev@gmail.com', label: 'Email' },
];

const primaryNav = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Experience', href: '#experience' },
];

const secondaryNav = [
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

const Footer = () => {
  const scrollTo = (href) => {
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer__top-line" aria-hidden="true" />
      <div className="container">
        <div className="footer__inner">
          {/* Brand Column */}
          <div className="footer__brand">
            <a
              href="#home"
              className="footer__logo"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#home');
              }}
            >
              <span className="footer__logo-mark">RK</span>
              <span className="footer__logo-info">
                <span className="footer__logo-name">Rituraj Kumar</span>
                <span className="footer__logo-sub">Full Stack Developer · AI/ML</span>
              </span>
            </a>

            <p className="footer__tagline">
              Designing and engineering scalable web platforms, native Android apps, and practical AI solutions.
            </p>

            <div className="footer__socials">
              {socials.map(({ icon: Icon, href, label }) => {
                const isMail = href.startsWith('mailto:');
                return (
                  <a
                    key={label}
                    href={href}
                    target={isMail ? undefined : '_blank'}
                    rel={isMail ? undefined : 'noopener noreferrer'}
                    className="footer__social"
                    aria-label={label}
                    title={label}
                  >
                    <Icon size={14} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="footer__col">
            <h4 className="footer__col-title">Navigation</h4>
            <ul className="footer__links">
              {primaryNav.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(href);
                    }}
                    className="footer__link"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Portfolio Column */}
          <div className="footer__col">
            <h4 className="footer__col-title">Portfolio</h4>
            <ul className="footer__links">
              {secondaryNav.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(href);
                    }}
                    className="footer__link"
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/Resume_Rituraj_Kumar.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__link footer__link--ext"
                >
                  Resume <FiExternalLink size={11} />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="footer__col">
            <h4 className="footer__col-title">Contact</h4>
            <ul className="footer__contact-list">
              <li>
                <FiMail size={13} />
                <a href="mailto:riturajkumar.dev@gmail.com" className="footer__link">
                  riturajkumar.dev@gmail.com
                </a>
              </li>
              <li>
                <FiPhone size={13} />
                <a href="tel:+919507091174" className="footer__link">
                  +91 9507091174
                </a>
              </li>
              <li>
                <FiMapPin size={13} />
                <span className="footer__contact-text">Ghaziabad, UP, India</span>
              </li>
            </ul>

            <div className="footer__available">
              <span className="footer__available-dot" />
              Open to Opportunities
            </div>
          </div>
        </div>

        {/* Bottom Utility Bar */}
        <div className="footer__bottom">
          <p className="footer__copy">
            &copy; {new Date().getFullYear()} <strong>Rituraj Kumar</strong>. All rights reserved.
          </p>

          <div className="footer__bottom-right">
            <span className="footer__built">Built with React &amp; Vite</span>
            <button
              type="button"
              className="footer__top-btn"
              onClick={() => scrollTo('#home')}
              aria-label="Scroll back to top"
            >
              Top <FiArrowUp size={12} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
