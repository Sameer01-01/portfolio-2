import React from 'react';
import {
  Code2,
  Brain,
  Library,
  Cpu,
  Globe,
  Database,
  Terminal,
} from 'lucide-react';
import { SKILLS_DATA } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Programming Languages':
        return <Code2 className="category-icon icon-cyan" size={20} />;
      case 'Machine Learning':
        return <Brain className="category-icon icon-purple" size={20} />;
      case 'Frameworks & Libraries':
        return <Library className="category-icon icon-emerald" size={20} />;
      case 'ML Models':
        return <Cpu className="category-icon icon-amber" size={20} />;
      case 'Web Development':
        return <Globe className="category-icon icon-blue" size={20} />;
      case 'Databases & Tools':
        return <Database className="category-icon icon-rose" size={20} />;
      default:
        return <Terminal className="category-icon" size={20} />;
    }
  };

  return (
    <section id="skills" className="section-padding skills-section">
      <div className="container">
        <div className="section-title-wrap">
          <div className="section-pill">
            <Cpu size={15} />
            <span>Core Competencies</span>
          </div>
          <h2 className="section-heading">Technical Skills</h2>
          <p className="section-description">
            Comprehensive toolkit spanning full-stack web engineering, machine learning pipelines, and databases.
          </p>
        </div>

        <div className="skills-categories-grid">
          {SKILLS_DATA.map((cat, idx) => (
            <div key={idx} className="skill-category-card">
              <div className="category-header">
                <div className="category-icon-box">
                  {getCategoryIcon(cat.category)}
                </div>
                <h3 className="category-title">{cat.category}</h3>
              </div>

              <div className="skills-pill-cloud">
                {cat.skills.map((skill, sIdx) => (
                  <span key={sIdx} className="skill-item-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

