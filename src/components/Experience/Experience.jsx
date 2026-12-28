import { useRef, useEffect } from 'react';
import { FaBriefcase, FaCalendarAlt, FaExternalLinkAlt, FaCodeBranch, FaAward } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';
import './Experience.css';

const summaryStats = [
  { num: '2', label: 'Virtual Internships' },
  { num: '15', unit: ' wks', label: 'Combined Duration' },
  { num: '25', unit: '%', label: 'RAG Accuracy Gain' },
  { num: '5', unit: '+', label: 'Mentor Reviews' },
];

const experienceData = [
  {
    id: 1,
    index: '01',
    role: 'Full Stack Python Developer Intern',
    company: 'Infosys Limited · Springboard (Internship 7.0 – B1)',
    duration: 'Jun 29, 2026 – Aug 31, 2026',
    mode: 'Virtual · 9 Weeks · Batch 1',
    project: 'ContractIQ — Intelligent Contract Analysis & Proactive Obligation Tracking System',
    accent: '#d4a853',
    badge: 'Completed',
    points: [
      'Built ContractIQ end-to-end using Python, FastAPI, React.js, PostgreSQL, and SQLAlchemy with secure JWT authentication and role-based access control (RBAC).',
      'Engineered AI-powered contract parsing and summarization modules to extract clauses, binding obligations, renewals, and compliance deadlines automatically.',
      'Delivered modules for compliance tracking, proactive notifications, organization management, reporting, and analytics dashboards.',
      'Implemented automated testing with Pytest and Jest alongside Docker containerization, CI/CD pipelines, and AWS deployment workflows.',
      'Collaborated as a Contributor (Main Group A) within an Agile engineering workflow with structured code reviews and Git version control.',
    ],
    tech: ['Python', 'FastAPI', 'React.js', 'PostgreSQL', 'SQLAlchemy', 'JWT / RBAC', 'Docker', 'AWS', 'Pytest', 'Jest'],
    repoUrl: 'https://github.com/springboardmentor182a-t/contract-obligation-07-26/tree/main-group-A',
    repoLabel: 'View Repository (Group A)',
  },
  {
    id: 2,
    index: '02',
    role: 'AI for Sustainability Virtual Intern',
    company: '1M1B · AICTE & IBM SkillsBuild Certified',
    duration: 'May 14, 2026 – Jun 26, 2026',
    mode: 'Virtual · 6 Weeks',
    project: 'Sustainability AI Solution — RAG & IBM Granite Models',
    accent: '#c9895b',
    badge: 'Certified',
    points: [
      'Applied Machine Learning, Generative AI, and Retrieval-Augmented Generation (RAG) frameworks to real-world sustainability challenges, improving context retrieval accuracy by 25% in test environments.',
      'Developed a sustainability-focused AI solution powered by IBM Granite Models, owning the full lifecycle from problem framing to working implementation.',
      'Presented technical architecture, evaluation results, and live project demos to a panel of 5+ industry mentors.',
    ],
    tech: ['Generative AI', 'RAG', 'IBM Granite', 'Machine Learning', 'Python', 'Responsible AI'],
    certSection: true,
  },
];

const Experience = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.scroll-reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 70);
            });
            entry.target.querySelectorAll('.exp-item').forEach((el, i) => {
              setTimeout(() => el.classList.add('exp-item--visible'), i * 120);
            });
          }
        });
      },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const scrollToCertifications = () => {
    document.getElementById('certifications')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="experience" className="experience section" ref={sectionRef}>
      <div className="experience__bg-orb" />
      <div className="container">
        <div className="section-header">
          <div className="section-tag scroll-reveal">Career Journey</div>
          <h2 className="section-title scroll-reveal">
            Professional <span>Experience</span>
          </h2>
          <p className="section-subtitle scroll-reveal">
            Industry internships applying full-stack engineering, AI/ML pipelines, and cloud-ready delivery practices.
          </p>
        </div>

        {/* Unified Experience Summary Bar */}
        <div className="exp-stats-bar scroll-reveal">
          {summaryStats.map(({ num, unit, label }) => (
            <div key={label} className="exp-stat-cell">
              <div className="exp-stat-value">
                {num}
                {unit && <span className="exp-stat-unit">{unit}</span>}
              </div>
              <div className="exp-stat-label">{label}</div>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="exp-timeline">
          <div className="exp-timeline__line" aria-hidden="true" />

          {experienceData.map((item) => (
            <article
              key={item.id}
              className="exp-item"
              style={{ '--card-accent': item.accent }}
            >
              {/* Crisp Square Timeline Node */}
              <div className="exp-item__node" aria-hidden="true">
                <FaBriefcase size={13} />
              </div>

              {/* Card */}
              <div className="exp-item__card">
                {/* Header */}
                <div className="exp-item__header">
                  <div className="exp-item__title-wrap">
                    <div className="exp-item__eyebrow">
                      <span className="exp-item__index">{item.index}</span>
                      <span className="exp-item__badge">{item.badge}</span>
                      <span className="exp-item__mode">{item.mode}</span>
                    </div>
                    <h3 className="exp-item__role">{item.role}</h3>
                    <p className="exp-item__company">{item.company}</p>
                  </div>

                  <div className="exp-item__date">
                    <FaCalendarAlt size={11} />
                    <span>{item.duration}</span>
                  </div>
                </div>

                {/* Key Project Strip */}
                <div className="exp-item__project">
                  <FaCodeBranch size={12} />
                  <span>
                    <strong>Project:</strong> {item.project}
                  </span>
                </div>

                {/* Impact Bullets */}
                <ul className="exp-item__points">
                  {item.points.map((point, idx) => (
                    <li key={idx} className="exp-item__point">
                      {point}
                    </li>
                  ))}
                </ul>

                {/* Footer: Tech Stack + Action Link */}
                <div className="exp-item__footer">
                  <div className="exp-item__tech">
                    {item.tech.map((t) => (
                      <span key={t} className="exp-item__tech-tag">
                        {t}
                      </span>
                    ))}
                  </div>

                  {item.repoUrl && (
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="exp-item__action"
                    >
                      {item.repoLabel} <FaExternalLinkAlt size={10} />
                    </a>
                  )}

                  {item.certSection && (
                    <button
                      type="button"
                      onClick={scrollToCertifications}
                      className="exp-item__action"
                    >
                      <FaAward size={12} /> View Certificate <FiArrowRight size={12} />
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
