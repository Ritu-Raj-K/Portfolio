import { useState, useRef, useEffect } from 'react';
import { FaCalendarAlt, FaAward, FaBuilding, FaTimes, FaExpand } from 'react-icons/fa';
import { certificationsList } from '../../data/certifications';
import './Certifications.css';

const categoryAccent = {
  Internship: '#38bdf8',
  Hackathon: '#a78bfa',
  Course: '#34d399',
  Competition: '#fbbf24',
  Assessment: '#60a5fa',
};

const uniqueCategories = ['All', ...new Set(certificationsList.map((c) => c.category))];

const resolveImg = (path) => {
  if (!path) return '';
  return path.startsWith('/') || path.startsWith('http') ? path : `/${path}`;
};

const CertCard = ({ cert, index, onPreview }) => {
  const [imgError, setImgError] = useState(false);
  const accent = categoryAccent[cert.category] || cert.color || '#38bdf8';
  const imgSrc = resolveImg(cert.image);
  const cardNum = String(index + 1).padStart(2, '0');

  return (
    <article
      className="cert-card cert-card--animate"
      style={{
        animationDelay: `${index * 0.045}s`,
        '--card-accent': accent,
      }}
    >
      {/* Uncropped Certificate Frame */}
      <button
        type="button"
        className="cert-card__img-wrap"
        onClick={() => onPreview(cert)}
        aria-label={`Preview certificate: ${cert.title}`}
      >
        {imgSrc && !imgError ? (
          <img
            loading="lazy"
            src={imgSrc}
            alt={cert.title}
            className="cert-card__img"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="cert-card__img-fallback">
            <FaAward size={40} />
          </div>
        )}

        <span className="cert-card__index">{cardNum}</span>
        <span className="cert-card__cat-badge">{cert.category}</span>

        <span className="cert-card__zoom-hint" aria-hidden="true">
          <FaExpand size={11} /> Preview
        </span>
      </button>

      {/* Body */}
      <div className="cert-card__body">
        <div className="cert-card__date">
          <FaCalendarAlt size={11} />
          <span>{cert.date}</span>
        </div>

        <h3 className="cert-card__title">{cert.title}</h3>

        <div className="cert-card__issuer">
          <FaBuilding size={11} />
          <span>{cert.issuer}</span>
        </div>

        <p className="cert-card__desc">{cert.description}</p>

        <div className="cert-card__footer">
          <button
            type="button"
            className="cert-card__btn"
            onClick={() => onPreview(cert)}
          >
            <FaExpand size={10} /> View Certificate
          </button>
        </div>
      </div>
    </article>
  );
};

const CertModal = ({ cert, onClose }) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [onClose]);

  if (!cert) return null;
  const accent = categoryAccent[cert.category] || cert.color || '#38bdf8';
  const imgSrc = resolveImg(cert.image);

  return (
    <div
      className="cert-modal"
      role="dialog"
      aria-modal="true"
      aria-label={cert.title}
      onClick={onClose}
      style={{ '--card-accent': accent }}
    >
      <div className="cert-modal__panel" onClick={(e) => e.stopPropagation()}>
        <div className="cert-modal__head">
          <div className="cert-modal__head-info">
            <span className="cert-modal__cat">{cert.category}</span>
            <h3 className="cert-modal__title">{cert.title}</h3>
          </div>
          <button
            type="button"
            className="cert-modal__close"
            onClick={onClose}
            aria-label="Close certificate preview"
          >
            <FaTimes size={15} />
          </button>
        </div>

        <div className="cert-modal__media">
          {imgSrc && !imgError ? (
            <img
              src={imgSrc}
              alt={cert.title}
              className="cert-modal__img"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="cert-modal__fallback">
              <FaAward size={56} />
              <span>Preview unavailable</span>
            </div>
          )}
        </div>

        <div className="cert-modal__meta">
          <div className="cert-modal__meta-row">
            <span className="cert-modal__meta-item">
              <FaBuilding size={12} /> {cert.issuer}
            </span>
            <span className="cert-modal__meta-item">
              <FaCalendarAlt size={12} /> {cert.date}
            </span>
          </div>
          <p className="cert-modal__desc">{cert.description}</p>
        </div>
      </div>
    </div>
  );
};

const Certifications = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [filterKey, setFilterKey] = useState(0);
  const [previewCert, setPreviewCert] = useState(null);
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

  const handleFilter = (cat) => {
    setActiveCategory(cat);
    setFilterKey((k) => k + 1);
  };

  const getCount = (cat) =>
    cat === 'All'
      ? certificationsList.length
      : certificationsList.filter((c) => c.category === cat).length;

  const filtered =
    activeCategory === 'All'
      ? certificationsList
      : certificationsList.filter((c) => c.category === activeCategory);

  return (
    <section id="certifications" className="certifications section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag scroll-reveal">Credentials</div>
          <h2 className="section-title scroll-reveal">
            Certifications &amp; <span>Achievements</span>
          </h2>
          <p className="section-subtitle scroll-reveal">
            Verified internships, hackathon wins, technical trainings, and assessments backing my engineering profile.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="cert__filters scroll-reveal" role="tablist" aria-label="Certificate categories">
          {uniqueCategories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                type="button"
                key={cat}
                role="tab"
                aria-selected={isActive}
                className={`cert__filter ${isActive ? 'cert__filter--active' : ''}`}
                onClick={() => handleFilter(cat)}
              >
                <span>{cat}</span>
                <span className="cert__filter-count">{getCount(cat)}</span>
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div className="certifications__grid" key={filterKey}>
          {filtered.map((cert, i) => (
            <CertCard
              key={cert.id}
              cert={cert}
              index={i}
              onPreview={setPreviewCert}
            />
          ))}
        </div>
      </div>

      {/* Preview Lightbox Modal */}
      {previewCert && (
        <CertModal cert={previewCert} onClose={() => setPreviewCert(null)} />
      )}
    </section>
  );
};

export default Certifications;
