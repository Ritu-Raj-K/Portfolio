import { useRef, useEffect } from 'react';
import {
  FaReact,
  FaNodeJs,
  FaJava,
  FaPython,
  FaDatabase,
  FaGlobe,
  FaMobileAlt,
  FaRobot,
  FaShieldAlt,
  FaCogs,
  FaCloudUploadAlt,
} from 'react-icons/fa';
import {
  SiMongodb,
  SiPostgresql,
  SiFastapi,
  SiAndroid,
  SiFlutter,
  SiTensorflow,
  SiScikitlearn,
  SiDocker,
} from 'react-icons/si';
import { FiCheck, FiArrowRight } from 'react-icons/fi';
import './Expertise.css';

const expertiseData = [
  {
    id: 'fullstack',
    index: '01',
    icon: FaGlobe,
    title: 'Full-Stack Web',
    subtitle: 'MERN · Python & FastAPI',
    accentColor: '#38bdf8',
    description:
      'Architecting responsive, production-ready web platforms with secure REST APIs, relational/NoSQL databases, and scalable cloud deployments.',
    techStack: [
      { icon: FaReact, name: 'React', color: '#61DAFB' },
      { icon: FaNodeJs, name: 'Node.js', color: '#68a063' },
      { icon: SiFastapi, name: 'FastAPI', color: '#009688' },
      { icon: SiPostgresql, name: 'PostgreSQL', color: '#60a5fa' },
    ],
    capabilities: [
      'RESTful API Design',
      'JWT & RBAC Security',
      'PostgreSQL & MongoDB',
      'Admin & Analytics UI',
      'Pytest / Jest Testing',
      'Docker & AWS Deploy',
    ],
    metric: '7+ Web Projects',
  },
  {
    id: 'mobile',
    index: '02',
    icon: FaMobileAlt,
    title: 'Mobile Engineering',
    subtitle: 'Android (Java/XML) · Flutter',
    accentColor: '#34d399',
    description:
      'Building reliable native Android and cross-platform Flutter applications with real-time Firebase sync, offline persistence, and clean UX.',
    techStack: [
      { icon: FaJava, name: 'Java', color: '#f89820' },
      { icon: SiAndroid, name: 'Android', color: '#3DDC84' },
      { icon: SiFlutter, name: 'Flutter', color: '#54C5F8' },
      { icon: FaDatabase, name: 'Firebase', color: '#FFCA28' },
    ],
    capabilities: [
      'Google Play Published',
      'Firebase Auth & Sync',
      'Offline-First Storage',
      'Material Design UI',
      'Multiplayer State',
      'API Integration',
    ],
    metric: '6+ Published Apps',
  },
  {
    id: 'aiml',
    index: '03',
    icon: FaRobot,
    title: 'AI / ML Systems',
    subtitle: 'Predictive ML · RAG & LLMs',
    accentColor: '#a78bfa',
    description:
      'Designing intelligent applications powered by supervised ML, computer vision, and RAG frameworks — deployed end-to-end via fast web APIs.',
    techStack: [
      { icon: FaPython, name: 'Python', color: '#4b8bbe' },
      { icon: SiTensorflow, name: 'TensorFlow', color: '#FF6F00' },
      { icon: SiScikitlearn, name: 'Scikit', color: '#F7931E' },
      { icon: SiMongodb, name: 'Data/RAG', color: '#a78bfa' },
    ],
    capabilities: [
      'RAG & GenAI Pipelines',
      'Supervised Modeling',
      'Computer Vision',
      'NLP Contract Parsing',
      'FastAPI Model Serving',
      'Data Preprocessing',
    ],
    metric: '3+ AI Solutions',
  },
];

const practices = [
  { icon: FaShieldAlt, title: 'Auth & Security', detail: 'JWT, RBAC & encrypted workflows' },
  { icon: FaCogs, title: 'API Architecture', detail: 'Modular REST APIs & clean schemas' },
  { icon: SiDocker, title: 'DevOps & Testing', detail: 'Docker, Git workflows, Pytest & Jest' },
  { icon: FaCloudUploadAlt, title: 'Cloud Deployment', detail: 'AWS, Vercel, Render & CI/CD' },
];

const Expertise = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.scroll-reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 80);
            });
            entry.target.querySelectorAll('.exp-card').forEach((el, i) => {
              setTimeout(() => el.classList.add('exp-card--visible'), i * 110);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="expertise" className="expertise section" ref={sectionRef}>
      <div className="expertise__bg-orb expertise__bg-orb--1" />
      <div className="expertise__bg-orb expertise__bg-orb--2" />

      <div className="container">
        <div className="section-header">
          <div className="section-tag scroll-reveal">Capabilities</div>
          <h2 className="section-title scroll-reveal">
            Core <span>Expertise</span>
          </h2>
          <p className="section-subtitle scroll-reveal">
            Three specialized engineering domains where I architect, build, and ship production-grade software.
          </p>
        </div>

        <div className="expertise__grid">
          {expertiseData.map((item) => {
            const DomainIcon = item.icon;
            return (
              <article
                key={item.id}
                className="exp-card glass-card"
                style={{ '--card-accent': item.accentColor }}
              >
                {/* Header */}
                <div className="exp-card__header">
                  <div className="exp-card__icon-box">
                    <DomainIcon size={18} />
                  </div>
                  <div className="exp-card__header-info">
                    <h3 className="exp-card__title">{item.title}</h3>
                    <p className="exp-card__subtitle">{item.subtitle}</p>
                  </div>
                  <span className="exp-card__index">{item.index}</span>
                </div>

                {/* Description */}
                <p className="exp-card__desc">{item.description}</p>

                {/* Uniform 4-column Tech Stack */}
                <div className="exp-card__section">
                  <span className="exp-card__label">Primary Stack</span>
                  <div className="exp-card__tech-grid">
                    {item.techStack.map(({ icon: Icon, name, color }) => (
                      <div key={name} className="exp-card__tech-item" title={name}>
                        <Icon size={17} style={{ color }} />
                        <span className="exp-card__tech-name">{name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Clean 2-column Capability Checklist */}
                <div className="exp-card__section exp-card__section--grow">
                  <span className="exp-card__label">Key Capabilities</span>
                  <ul className="exp-card__list">
                    {item.capabilities.map((cap) => (
                      <li key={cap} className="exp-card__list-item">
                        <FiCheck size={12} />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer */}
                <div className="exp-card__footer">
                  <span className="exp-card__metric">{item.metric}</span>
                  <button
                    type="button"
                    className="exp-card__link"
                    onClick={scrollToProjects}
                  >
                    View Work <FiArrowRight size={13} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Cross-Cutting Engineering Standards Strip */}
        <div className="expertise__practices scroll-reveal">
          {practices.map(({ icon: Icon, title, detail }) => (
            <div key={title} className="expertise__practice">
              <div className="expertise__practice-icon">
                <Icon size={15} />
              </div>
              <div className="expertise__practice-copy">
                <h4 className="expertise__practice-title">{title}</h4>
                <p className="expertise__practice-detail">{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;
