import { useState, useEffect, useRef } from 'react';
import { skillCategories } from '../../data/skills';
import {
  FaReact, FaJs, FaHtml5, FaCss3Alt, FaNodeJs, FaPython, FaJava, FaGitAlt,
  FaComments, FaUsers, FaBrain, FaUserTie, FaClock, FaLightbulb, FaGithub,
  FaAws, FaDatabase, FaCubes, FaSyncAlt, FaPalette,
  FaCode, FaLaptopCode, FaServer, FaMicrochip, FaTools, FaRobot, FaLayerGroup,
} from 'react-icons/fa';
import {
  SiExpress, SiDjango, SiMongodb, SiMysql, SiFirebase, SiSqlite,
  SiC, SiCplusplus, SiCodeforces, SiXml, SiPostman, SiAndroid,
  SiKotlin, SiGradle, SiGoogleplay, SiTensorflow, SiScikitlearn,
  SiNumpy, SiPandas, SiJupyter, SiFastapi, SiPostgresql, SiDocker,
  SiVercel, SiRender,
} from 'react-icons/si';
import { TbApi } from 'react-icons/tb';
import { VscVscode } from 'react-icons/vsc';
import './Skills.css';

const iconMap = {
  FaReact, FaJs, FaHtml5, FaCss3Alt, FaNodeJs, FaPython, FaJava, FaGitAlt,
  FaComments, FaUsers, FaBrain, FaUserTie, FaClock, FaLightbulb, FaSyncAlt,
  FaPalette, FaGithub, FaAws, FaDatabase, FaCubes, FaLayerGroup,
  FaCode, FaLaptopCode, FaServer, FaMicrochip, FaTools, FaRobot,
  SiExpress, SiDjango, SiMongodb, SiMysql, SiFirebase, SiSqlite, SiC,
  SiCplusplus, SiCodeforces, SiXml, SiPostman, SiAndroid, SiKotlin,
  SiGradle, SiGoogleplay, SiTensorflow, SiScikitlearn, SiNumpy, SiPandas,
  SiJupyter, SiFastapi, SiPostgresql, SiDocker, SiVercel, SiRender,
  TbApi, VscVscode,
};

const getTier = (level) => {
  if (level >= 88) return 'Expert';
  if (level >= 80) return 'Advanced';
  return 'Proficient';
};

const totalSkillsCount = skillCategories.reduce((sum, cat) => sum + cat.skills.length, 0);

const SkillCard = ({ name, level, color, icon: iconName, animate }) => {
  const IconComponent = iconMap[iconName] || FaCode;
  const tier = getTier(level);
  return (
    <div className="skill-card">
      <div className="skill-card__header">
        <div className="skill-card__icon" style={{ color }}>
          <IconComponent size={17} />
        </div>
        <div className="skill-card__meta">
          <span className="skill-card__name">{name}</span>
          <span className="skill-card__tier">{tier}</span>
        </div>
        <span className="skill-card__pct">{level}%</span>
      </div>
      <div className="skill-card__track">
        <div
          className="skill-card__fill"
          style={{
            width: animate ? `${level}%` : '0%',
            background: color,
          }}
        />
      </div>
    </div>
  );
};

const Skills = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [animate, setAnimate] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
          entry.target.querySelectorAll('.scroll-reveal').forEach((el, i) => {
            setTimeout(() => el.classList.add('visible'), i * 70);
          });
        }
      },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleTabChange = (key) => {
    setAnimate(false);
    setActiveTab(key);
    requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
  };

  const selectedCategory =
    activeTab === 'all' ? null : skillCategories[Number(activeTab)];

  const avgProficiency = selectedCategory
    ? Math.round(
        selectedCategory.skills.reduce((sum, s) => sum + s.level, 0) /
          selectedCategory.skills.length
      )
    : null;

  return (
    <section id="skills" className="skills section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag scroll-reveal">Technical Matrix</div>
          <h2 className="section-title scroll-reveal">
            Skills &amp; <span>Technologies</span>
          </h2>
          <p className="section-subtitle scroll-reveal">
            A structured overview of languages, frameworks, databases, cloud tools, and engineering fundamentals.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="skills__tabs scroll-reveal" role="tablist" aria-label="Skill categories">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'all'}
            className={`skills__tab ${activeTab === 'all' ? 'skills__tab--active' : ''}`}
            onClick={() => handleTabChange('all')}
          >
            <FaLayerGroup size={13} />
            <span>Overview</span>
            <span className="skills__tab-count">{totalSkillsCount}</span>
          </button>

          {skillCategories.map((cat, i) => {
            const TabIcon = iconMap[cat.icon];
            const isActive = activeTab === String(i);
            return (
              <button
                type="button"
                key={cat.title}
                role="tab"
                aria-selected={isActive}
                className={`skills__tab ${isActive ? 'skills__tab--active' : ''}`}
                onClick={() => handleTabChange(String(i))}
              >
                {TabIcon && <TabIcon size={13} />}
                <span>{cat.title}</span>
                <span className="skills__tab-count">{cat.skills.length}</span>
              </button>
            );
          })}
        </div>

        {/* View 1 — Scannable Executive Matrix (All Categories) */}
        {activeTab === 'all' ? (
          <div className="skills__matrix" key="all">
            {skillCategories.map((cat, idx) => {
              const CatIcon = iconMap[cat.icon] || FaCode;
              return (
                <article
                  key={cat.title}
                  className="skills__group skill-item"
                  style={{ animationDelay: `${idx * 0.04}s` }}
                >
                  <div className="skills__group-head">
                    <div className="skills__group-title-wrap">
                      <span className="skills__group-icon">
                        <CatIcon size={14} />
                      </span>
                      <h3 className="skills__group-title">{cat.title}</h3>
                    </div>
                    <button
                      type="button"
                      className="skills__group-count"
                      onClick={() => handleTabChange(String(idx))}
                      title={`View ${cat.title} details`}
                    >
                      {cat.skills.length} items
                    </button>
                  </div>

                  <div className="skills__group-list">
                    {cat.skills.map((skill) => {
                      const IconComponent = iconMap[skill.icon] || FaCode;
                      return (
                        <div key={skill.name} className="skills__chip">
                          <IconComponent size={13} style={{ color: skill.color }} />
                          <span className="skills__chip-name">{skill.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* View 2 — Focused Category Proficiency Breakdown */
          <div className="skills__detail-wrap" key={activeTab}>
            <div className="skills__detail-bar">
              <div className="skills__detail-info">
                <span className="skills__detail-label">Category</span>
                <span className="skills__detail-value">{selectedCategory.title}</span>
              </div>
              <div className="skills__detail-stats">
                <span>
                  <strong>{selectedCategory.skills.length}</strong> Skills
                </span>
                <span className="skills__detail-sep" />
                <span>
                  Avg. <strong>{avgProficiency}%</strong>
                </span>
              </div>
            </div>

            <div className="skills__grid">
              {selectedCategory.skills.map((skill, i) => (
                <div
                  key={skill.name}
                  className="skill-item"
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  <SkillCard {...skill} animate={animate} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Skills;
