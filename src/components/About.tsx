import React from 'react';
import { User, Terminal, Sparkles, Award, Layers } from 'lucide-react';
import { ABOUT_TEXT, PERSONAL_DETAILS } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section id="about" className="section-padding about-section">
      <div className="container">
        <div className="section-title-wrap">
          <div className="section-pill">
            <User size={15} />
            <span>About Me</span>
          </div>
          <h2 className="section-heading">Introduction & Background</h2>
          <p className="section-description">
            Full-Stack Developer and Machine Learning enthusiast with a strong engineering foundation.
          </p>
        </div>

        <div className="about-content-card">
          <div className="about-quote-box">
            <div className="quote-indicator"></div>
            <p className="about-verbatim-text">
              "{ABOUT_TEXT}"
            </p>
          </div>

          <div className="about-pillars-grid">
            <div className="pillar-item">
              <div className="pillar-icon-box">
                <Terminal size={20} />
              </div>
              <h4>Full-Stack Architecture</h4>
              <p>
                Hands-on expertise designing robust RESTful APIs, modular backends, and responsive user interfaces with modern React, Node.js, and databases.
              </p>
            </div>

            <div className="pillar-item">
              <div className="pillar-icon-box">
                <Sparkles size={20} />
              </div>
              <h4>AI & Deep Learning</h4>
              <p>
                Building and fine-tuning computer vision models, transfer learning pipelines, and deploying interactive AI tools with TensorFlow and Scikit-learn.
              </p>
            </div>

            <div className="pillar-item">
              <div className="pillar-icon-box">
                <Award size={20} />
              </div>
              <h4>Competitive & Hackathon Wins</h4>
              <p>
                8 hackathon wins developing production-ready prototypes under high-pressure competitive environments across college and inter-college levels.
              </p>
            </div>

            <div className="pillar-item">
              <div className="pillar-icon-box">
                <Layers size={20} />
              </div>
              <h4>Technical Leadership</h4>
              <p>
                Serving as Technical Lead across 4 college clubs and contributing as a core technical member across 17 technical clubs.
              </p>
            </div>
          </div>

          <div className="about-quick-specs">
            <div className="spec-row">
              <span className="spec-label">Name:</span>
              <span className="spec-value">{PERSONAL_DETAILS.fullName}</span>
            </div>
            <div className="spec-row">
              <span className="spec-label">Education:</span>
              <span className="spec-value">B.Tech CSE, SRM Institute of Science and Technology</span>
            </div>
            <div className="spec-row">
              <span className="spec-label">Academic GPA:</span>
              <span className="spec-value highlight">8.75 / 10</span>
            </div>
            <div className="spec-row">
              <span className="spec-label">Location:</span>
              <span className="spec-value">Chennai, India</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
