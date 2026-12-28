import { useState, useRef, useEffect } from 'react';
import { FiExternalLink, FiGithub, FiArrowUpRight } from 'react-icons/fi';
import { FaGlobe, FaMobileAlt, FaRobot, FaLayerGroup, FaGooglePlay, FaStar } from 'react-icons/fa';
import { webProjectsList, appProjectsList, aiMlProjectsList } from '../../data/projects';
import './Projects.css';

const categoryMeta = {
  web: { label: 'Web', icon: FaGlobe, accent: '#38bdf8' },
  mobile: { label: 'Mobile', icon: FaMobileAlt, accent: '#34d399' },
  ai: { label: 'AI / ML', icon: FaRobot, accent: '#a78bfa' },
};

const filters = [
  { label: 'All Projects', icon: FaLayerGroup, key: 'all' },
  { label: 'Web', icon: FaGlobe, key: 'web' },
  { label: 'Mobile', icon: FaMobileAlt, key: 'mobile' },
  { label: 'AI / ML', icon: FaRobot, key: 'ai' },
];

const taggedByCategory = {
  web: webProjectsList.map((p) => ({ ...p, category: 'web' })),
  mobile: appProjectsList.map((p) => ({ ...p, category: 'mobile' })),
  ai: aiMlProjectsList.map((p) => ({ ...p, category: 'ai' })),
};

// Deduplicate by name for the "All" view while keeping cross-category items in their respective tabs
const uniqueAllProjects = [
  ...taggedByCategory.web,
  ...taggedByCategory.mobile,
  ...taggedByCategory.ai,
].filter((proj, idx, arr) => arr.findIndex((item) => item.name === proj.name) === idx);

/* ── Project Card ──────────────────────────────────── */
const ProjectCard = ({ project, index }) => {
  const [imgError, setImgError] = useState(false);
  const meta = categoryMeta[project.category];
  const CatIcon = meta.icon;
  const isPlayStore = project.visitUrl?.includes('play.google.com');
  const isRepoOnly = project.visitUrl === project.githubUrl;
  const isCover = project.fit === 'cover';
  const cardNum = String(index + 1).padStart(2, '0');

  return (
    <article
      className="project-card project-card--animate"
      style={{
        animationDelay: `${index * 0.045}s`,
        '--card-accent': meta.accent,
      }}
    >
      {/* Thumbnail Stage — preserves full logo without cropping */}
      <div className={`project-card__img-wrap ${isCover ? 'project-card__img-wrap--cover' : ''}`}>
        {!imgError ? (
          <>
            {!isCover && (
              <img
                src={project.imageUrl}
                alt=""
                aria-hidden="true"
                className="project-card__img-bg"
              />
            )}
            <img
              loading="lazy"
              src={project.imageUrl}
              alt={project.name}
              className={`project-card__img ${isCover ? 'project-card__img--cover' : 'project-card__img--contain'}`}
              onError={() => setImgError(true)}
            />
          </>
        ) : (
          <div className="project-card__img-fallback">
            <span>{project.name.charAt(0)}</span>
          </div>
        )}

        <div className="project-card__img-shade" aria-hidden="true" />

        {/* Editorial Index Badge */}
        <span className="project-card__index">{cardNum}</span>

        {/* Crisp Category Pill */}
        <span className="project-card__cat-badge">
          <CatIcon size={10} />
          {meta.label}
        </span>
      </div>

      {/* Body */}
      <div className="project-card__body">
        <div className="project-card__meta-row">
          <span className="project-card__app-name">{project.appName}</span>
          {project.featured && (
            <span className="project-card__featured" title="Featured project">
              <FaStar size={9} /> Featured
            </span>
          )}
        </div>

        <h3 className="project-card__name">{project.name}</h3>
        <p className="project-card__desc">{project.description}</p>

        {/* Tech Tags */}
        <div className="project-card__tags">
          {project.tags?.map((tag) => (
            <span key={tag} className="project-card__tag">
              {tag}
            </span>
          ))}
        </div>

        {/* Crisp Button Action Footer */}
        <div className="project-card__footer">
          <a
            href={project.visitUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card__btn project-card__btn--primary"
          >
            {isPlayStore ? (
              <>
                <FaGooglePlay size={10} /> Play Store
              </>
            ) : isRepoOnly ? (
              <>
                <FiExternalLink size={12} /> View Project
              </>
            ) : (
              <>
                <FiExternalLink size={12} /> Live Demo
              </>
            )}
          </a>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card__btn"
          >
            <FiGithub size={12} /> Source
          </a>
        </div>
      </div>
    </article>
  );
};

/* ── Projects Section ──────────────────────────────── */
const Projects = () => {
  const [active, setActive] = useState('all');
  const [filterKey, setFilterKey] = useState(0);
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
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleFilter = (key) => {
    setActive(key);
    setFilterKey((k) => k + 1);
  };

  const getCount = (key) =>
    key === 'all' ? uniqueAllProjects.length : taggedByCategory[key].length;

  const filtered =
    active === 'all' ? uniqueAllProjects : taggedByCategory[active];

  return (
    <section id="projects" className="projects section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag scroll-reveal">Selected Work</div>
          <h2 className="section-title scroll-reveal">
            Featured <span>Projects</span>
          </h2>
          <p className="section-subtitle scroll-reveal">
            Production web platforms, published mobile applications, and AI/ML solutions built end to end.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="projects__filters scroll-reveal" role="tablist" aria-label="Project categories">
          {filters.map(({ label, icon: Icon, key }) => (
            <button
              type="button"
              key={key}
              role="tab"
              aria-selected={active === key}
              className={`projects__filter ${active === key ? 'projects__filter--active' : ''}`}
              onClick={() => handleFilter(key)}
            >
              <Icon size={13} />
              <span>{label}</span>
              <span className="projects__filter-count">{getCount(key)}</span>
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="projects__grid" key={filterKey}>
          {filtered.map((project, i) => (
            <ProjectCard
              key={`${active}-${project.name}`}
              project={project}
              index={i}
            />
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="projects__github-cta scroll-reveal">
          <a
            href="https://github.com/Ritu-Raj-K"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <FiGithub size={15} /> View All Repositories <FiArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
