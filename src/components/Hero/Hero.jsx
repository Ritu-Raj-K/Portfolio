import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { SiLeetcode } from 'react-icons/si';
import {
  FiArrowDown,
  FiArrowRight,
  FiFileText,
  FiMapPin,
  FiAward,
  FiCheckCircle,
} from 'react-icons/fi';
import useTypewriter from '../../hooks/useTypewriter';
import './Hero.css';

const roles = [
  'Full Stack Developer',
  'MERN Stack Engineer',
  'Python & FastAPI Developer',
  'Android & Flutter Developer',
  'AI / ML Engineer',
];

const credentials = [
  'Infosys Springboard 7.0',
  '1M1B · IBM Certified',
  "1st · Hack O'Clock 2.0",
];

const techHighlights = ['React.js', 'Node.js', 'Python', 'FastAPI', 'Android', 'AI / ML'];

const socials = [
  { icon: FaGithub, href: 'https://github.com/Ritu-Raj-K', label: 'GitHub' },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/ritu-raj-k/', label: 'LinkedIn' },
  { icon: SiLeetcode, href: 'https://leetcode.com/u/Ritu-Raj-K/', label: 'LeetCode' },
  { icon: FaXTwitter, href: 'https://x.com/Raj_Ritu_Kumar', label: 'X (Twitter)' },
  { icon: FaInstagram, href: 'https://www.instagram.com/raj.ritu.kumar', label: 'Instagram' },
];

const stats = [
  { num: '15', label: 'Projects' },
  { num: '6', label: 'Apps' },
  { num: '2', label: 'Years' },
];

const Hero = () => {
  const typedText = useTypewriter(roles, 75, 1800);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="hero">
      {/* ── Architectural Background ───────── */}
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__orb hero__orb--1" />
        <div className="hero__orb hero__orb--2" />
        <div className="hero__grid" />
        <div className="hero__vignette" />
      </div>

      <div className="hero__container">
        {/* ── LEFT — Executive Intro ───────── */}
        <div className="hero__left">
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            Available for Full-Time &amp; Internships
          </div>

          <p className="hero__greeting">Hello, I&apos;m</p>

          <h1 className="hero__title">
            <span className="hero__name">Rituraj Kumar</span>
          </h1>

          <div className="hero__typewriter">
            <span className="hero__role">{typedText}</span>
            <span className="hero__cursor" />
          </div>

          <p className="hero__bio">
            Engineering scalable web platforms, native mobile apps, and AI-enabled systems across{' '}
            <strong>MERN, Python/FastAPI, Android, and Machine Learning</strong> — focused on clean architecture,
            security, and production delivery.
          </p>

          {/* Compact Trust / Credentials Row */}
          <div className="hero__credentials">
            {credentials.map((item) => (
              <span key={item} className="hero__credential">
                <FiCheckCircle size={12} /> {item}
              </span>
            ))}
          </div>

          {/* Core Stack */}
          <div className="hero__stack">
            {techHighlights.map((tech) => (
              <span key={tech} className="hero__stack-item">
                {tech}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div className="hero__ctas">
            <button type="button" className="btn-primary hero__btn-projects" onClick={() => scrollTo('projects')}>
              View Projects <FiArrowDown size={14} />
            </button>
            <a
              href="/Resume_Rituraj_Kumar.html"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <FiFileText size={14} /> Resume
            </a>
            <button type="button" className="hero__cta-link" onClick={() => scrollTo('contact')}>
              Contact <FiArrowRight size={14} />
            </button>
          </div>

          {/* Stats & Socials Row */}
          <div className="hero__footer-row">
            <div className="hero__stats-inline">
              {stats.map(({ num, label }) => (
                <div key={label} className="hero__stat-item">
                  <span className="hero__stat-number">
                    {num}
                    <span className="hero__stat-plus">+</span>
                  </span>
                  <span className="hero__stat-desc">{label}</span>
                </div>
              ))}
            </div>

            <div className="hero__divider-v" />

            <div className="hero__socials-clean">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero__social-icon-btn"
                  aria-label={label}
                  title={label}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ── RIGHT — Executive Portrait Dossier ── */}
        <div className="hero__right">
          <div className="hero__portrait-glow" aria-hidden="true" />
          <div className="hero__portrait-card">
            <span className="hero__corner hero__corner--tl" aria-hidden="true" />
            <span className="hero__corner hero__corner--br" aria-hidden="true" />

            {/* Top Editorial Metadata Strip */}
            <div className="hero__portrait-top">
              <span className="hero__portrait-meta-label">B.Tech CS/AI · 2023–27</span>
              <span className="hero__portrait-live">
                <span className="hero__portrait-live-dot" /> Open
              </span>
            </div>

            <div className="hero__photo-frame">
              <img
                src="/img/rituraj.jpeg"
                alt="Rituraj Kumar"
                className="hero__photo"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div className="hero__photo-fallback">
                <span>RK</span>
              </div>
            </div>

            <div className="hero__portrait-footer">
              <div className="hero__portrait-meta">
                <span className="hero__portrait-name">Rituraj Kumar</span>
                <span className="hero__portrait-loc">
                  <FiMapPin size={11} /> Ghaziabad, UP, India
                </span>
              </div>
              <div className="hero__portrait-tag">
                <FiAward size={11} /> 1st · Hack O&apos;Clock
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        className="hero__scroll-indicator"
        onClick={() => scrollTo('about')}
        aria-label="Scroll to about"
      >
        <span className="hero__scroll-text">Scroll</span>
        <div className="hero__scroll-line">
          <div className="hero__scroll-dot" />
        </div>
      </button>
    </section>
  );
};

export default Hero;
