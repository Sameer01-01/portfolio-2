import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle } from 'lucide-react';
import { EXPERIENCE_LIST } from '../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="section-padding experience-section">
      <div className="container">
        <div className="section-title-wrap">
          <div className="section-pill">
            <Briefcase size={15} />
            <span>Professional Journey</span>
          </div>
          <h2 className="section-heading">Experience</h2>
          <p className="section-description">
            Hands-on internships building full-stack platforms and machine learning pipelines.
          </p>
        </div>

        <div className="experience-list">
          {EXPERIENCE_LIST.map((exp) => (
            <div key={exp.id} className="experience-card">
              <div className="experience-sidebar">
                <div className="experience-company-initials">
                  {exp.company.substring(0, 2).toUpperCase()}
                </div>
              </div>

              <div className="experience-content">
                <div className="experience-header">
                  <div>
                    <h3 className="experience-role">{exp.role}</h3>
                    <h4 className="experience-company">{exp.company}</h4>
                  </div>
                  <div className="experience-meta">
                    <span className="meta-pill">
                      <Calendar size={14} />
                      {exp.duration}
                    </span>
                    <span className="meta-pill">
                      <MapPin size={14} />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <div className="experience-bullets-list">
                  {exp.bullets.map((bullet, bIdx) => (
                    <div key={bIdx} className="bullet-item">
                      <CheckCircle size={17} className="bullet-icon" />
                      <p className="bullet-text">{bullet}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
