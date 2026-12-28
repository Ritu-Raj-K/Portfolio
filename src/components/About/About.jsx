import { useEffect, useRef } from 'react';
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaCode,
  FaMobileAlt,
  FaBrain,
  FaGraduationCap,
  FaTrophy,
  FaMapMarkerAlt,
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { SiLeetcode } from 'react-icons/si';
import { FiDownload, FiMail, FiPhone, FiArrowRight } from 'react-icons/fi';
import './About.css';

const stats = [
  { num: '15', label: 'Projects Delivered' },
  { num: '6', label: 'Apps Published' },
  { num: '2', label: 'Years Experience' },
  { num: '10', label: 'Core Technologies' },
];

const pillars = [
  {
    icon: FaCode,
    title: 'Full-Stack Web',
    detail: 'React, Node.js, FastAPI, Django & SQL/NoSQL',
  },
  {
    icon: FaMobileAlt,
    title: 'Mobile Engineering',
    detail: 'Android (Java/XML), Flutter & Firebase',
  },
  {
    icon: FaBrain,
    title: 'AI & Automation',
    detail: 'ML, RAG pipelines & LLM integration',
  },
];

const highlights = [
  { title: '1st Place', meta: "Hack O'Clock 2.0 · GDG IILM" },
  { title: '2nd Runner-Up', meta: 'Hacknovate 7.0 · Solve Sphere' },
  { title: '2nd Position', meta: 'Techfolio · ABESIT' },
  { title: 'Top 21%', meta: 'Python & DSA Assessment' },
];

const socials = [
  { icon: FaGithub, href: 'https://github.com/Ritu-Raj-K', label: 'GitHub' },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/ritu-raj-k/', label: 'LinkedIn' },
  { icon: SiLeetcode, href: 'https://leetcode.com/u/Ritu-Raj-K/', label: 'LeetCode' },
  { icon: FaXTwitter, href: 'https://x.com/Raj_Ritu_Kumar', label: 'X (Twitter)' },
  { icon: FaInstagram, href: 'https://www.instagram.com/raj.ritu.kumar', label: 'Instagram' },
];

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.scroll-reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 70);
            });
          }
        });
      },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="about" className="about section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag scroll-reveal">About Me</div>
          <h2 className="section-title scroll-reveal">
            Building Reliable <span>Digital Products</span>
          </h2>
          <p className="section-subtitle scroll-reveal">
            Full-Stack Developer, Android Engineer, and AI/ML practitioner focused on clean architecture and measurable impact.
          </p>
        </div>

        {/* Row 1 — Balanced 2-Column Executive Layout */}
        <div className="about__grid">
          {/* Left — Identity & Contact Card */}
          <aside className="about__profile scroll-reveal">
            <div className="about__profile-top">
              <div className="about__profile-head">
                <div className="about__photo-box">
                  <img
                    src="/img/rituraj.jpeg"
                    alt="Rituraj Kumar"
                    className="about__photo"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className="about__photo-fallback">RK</div>
                </div>
                <div className="about__profile-meta">
                  <h3 className="about__profile-name">Rituraj Kumar</h3>
                  <p className="about__profile-role">Full Stack Developer · AI/ML</p>
                  <span className="about__status">Open to Opportunities</span>
                </div>
              </div>

              {/* Education */}
              <div className="about__edu">
                <div className="about__block-label">
                  <FaGraduationCap size={12} /> Education
                </div>
                <p className="about__edu-degree">B.Tech — Computer Science / AI</p>
                <p className="about__edu-school">ABES Institute of Technology, AKTU</p>
                <p className="about__edu-year">2023 – 2027 · Ghaziabad, UP</p>
              </div>

              {/* Contact Details */}
              <div className="about__details">
                <div className="about__detail">
                  <span className="about__detail-label">
                    <FiMail size={12} /> Email
                  </span>
                  <a href="mailto:riturajkumar.dev@gmail.com" className="about__detail-link">
                    riturajkumar.dev@gmail.com
                  </a>
                </div>
                <div className="about__detail">
                  <span className="about__detail-label">
                    <FiPhone size={12} /> Phone
                  </span>
                  <a href="tel:+919507091174" className="about__detail-link">
                    +91 9507091174
                  </a>
                </div>
                <div className="about__detail">
                  <span className="about__detail-label">
                    <FaMapMarkerAlt size={12} /> Location
                  </span>
                  <span className="about__detail-value">Ghaziabad, UP, India</span>
                </div>
              </div>
            </div>

            {/* Pinned Social Footer */}
            <div className="about__profile-foot">
              <span className="about__block-label" style={{ marginBottom: 0 }}>Connect</span>
              <div className="about__socials">
                {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="about__social"
                    aria-label={label}
                    title={label}
                  >
                    <Icon size={14} />
                  </a>
                ))}
              </div>
            </div>
          </aside>

          {/* Right — Executive Summary Card (exact matching height) */}
          <div className="about__summary-card scroll-reveal">
            <div className="about__summary-top">
              <div className="about__summary-head">
                <h3 className="about__heading">Executive Summary</h3>
                <span className="about__edition">Profile · 2026</span>
              </div>

              <p className="about__bio">
                I specialize in designing and delivering production-ready web, mobile, and AI-enabled applications using{' '}
                <strong>React.js, Node.js, Python, FastAPI, Django, and Android (Java/Flutter)</strong>. My work spans
                end-to-end engineering — from database architecture and secure <strong>JWT/RBAC APIs</strong> to
                responsive interfaces and cloud deployment.
              </p>
              <p className="about__bio">
                Through internships with <strong>Infosys Springboard</strong> and <strong>1M1B (AICTE &amp; IBM)</strong>,
                I have built intelligent contract analysis and sustainability AI systems incorporating <strong>RAG,
                automated testing, Docker, AWS, and CI/CD</strong> workflows.
              </p>

              {/* Core Pillars */}
              <div className="about__pillars">
                {pillars.map(({ icon: Icon, title, detail }) => (
                  <div key={title} className="about__pillar">
                    <div className="about__pillar-head">
                      <span className="about__pillar-icon">
                        <Icon size={13} />
                      </span>
                      <h4 className="about__pillar-title">{title}</h4>
                    </div>
                    <p className="about__pillar-detail">{detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Pinned Actions Footer */}
            <div className="about__actions">
              <a
                href="/Resume_Rituraj_Kumar.html"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <FiDownload size={14} /> View / Download Resume
              </a>
              <button type="button" onClick={scrollToContact} className="btn-secondary">
                Get in Touch <FiArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Row 2 — Full-Width Achievements Strip */}
        <div className="about__achievements scroll-reveal">
          <div className="about__achievements-label">
            <FaTrophy size={12} /> Key Achievements
          </div>
          <div className="about__highlights">
            {highlights.map(({ title, meta }) => (
              <div key={meta} className="about__highlight">
                <span className="about__highlight-title">{title}</span>
                <span className="about__highlight-meta">{meta}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Row 3 — Architectural Single-Bar KPI Strip */}
        <div className="about__stats-bar scroll-reveal">
          {stats.map(({ num, label }) => (
            <div key={label} className="about__stat-cell">
              <div className="about__stat-value">
                {num}
                <span className="about__stat-plus">+</span>
              </div>
              <div className="about__stat-label">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
