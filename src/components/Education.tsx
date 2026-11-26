import React from 'react';
import { GraduationCap, Calendar, Award, BookOpen } from 'lucide-react';
import { EDUCATION_LIST } from '../data/portfolioData';

export const Education: React.FC = () => {
  return (
    <section id="education" className="section-padding education-section">
      <div className="container">
        <div className="section-title-wrap">
          <div className="section-pill">
            <GraduationCap size={15} />
            <span>Academic Background</span>
          </div>
          <h2 className="section-heading">Education</h2>
          <p className="section-description">
            Academic qualifications and performance milestones.
          </p>
        </div>

        <div className="education-timeline">
          {EDUCATION_LIST.map((edu, idx) => (
            <div key={edu.id} className="education-card">
              <div className="education-number-tag">0{idx + 1}</div>
              <div className="education-body">
                <div className="education-header">
                  <div>
                    <h3 className="education-institution">{edu.institution}</h3>
                    <h4 className="education-degree">{edu.degree}</h4>
                  </div>
                  <div className="education-badge-group">
                    <span className="duration-badge">
                      <Calendar size={14} />
                      {edu.durationOrYear}
                    </span>
                    <span className="score-badge">
                      <Award size={14} />
                      {edu.score}
                    </span>
                  </div>
                </div>

                <div className="education-details-row">
                  <BookOpen size={15} className="details-icon" />
                  <span className="details-text">{edu.details}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
