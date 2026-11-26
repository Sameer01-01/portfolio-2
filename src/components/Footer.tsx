import React from 'react';
import { ArrowUp, Terminal, Mail, Phone, Code2 } from 'lucide-react';
import { PERSONAL_DETAILS } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './Icons';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="portfolio-footer">
      <div className="container footer-container">
        <div className="footer-top-row">
          <div className="footer-brand">
            <div className="footer-logo">
              <Terminal size={18} className="logo-icon" />
              <span>{PERSONAL_DETAILS.fullName}</span>
            </div>
            <p className="footer-bio">
              Computer Science undergraduate · SRM Institute of Science and Technology (2023 – 2027) · Chennai, India.
            </p>
          </div>

          <div className="footer-nav-col">
            <span className="footer-col-title">Navigation</span>
            <div className="footer-nav-grid">
              <a href="#about" className="footer-nav-link">About</a>
              <a href="#education" className="footer-nav-link">Education</a>
              <a href="#experience" className="footer-nav-link">Experience</a>
              <a href="#projects" className="footer-nav-link">Projects</a>
              <a href="#skills" className="footer-nav-link">Technical Skills</a>
              <a href="#achievements" className="footer-nav-link">Achievements</a>
              <a href="#certifications" className="footer-nav-link">Certifications</a>
              <a href="#contact" className="footer-nav-link">Contact</a>
            </div>
          </div>

          <div className="footer-social-col">
            <span className="footer-col-title">Connect</span>
            <div className="footer-social-links">
              <a href={`mailto:${PERSONAL_DETAILS.email}`} className="footer-social-icon" title="Email">
                <Mail size={16} />
                <span>{PERSONAL_DETAILS.email}</span>
              </a>
              <a href={`tel:${PERSONAL_DETAILS.phone}`} className="footer-social-icon" title="Phone">
                <Phone size={16} />
                <span>{PERSONAL_DETAILS.phone}</span>
              </a>
              <a href={PERSONAL_DETAILS.linkedIn} target="_blank" rel="noopener noreferrer" className="footer-social-icon" title="LinkedIn">
                <LinkedinIcon size={16} />
                <span>LinkedIn</span>
              </a>
              <a href={PERSONAL_DETAILS.gitHub} target="_blank" rel="noopener noreferrer" className="footer-social-icon" title="GitHub">
                <GithubIcon size={16} />
                <span>GitHub</span>
              </a>
              <a href={PERSONAL_DETAILS.leetCode} target="_blank" rel="noopener noreferrer" className="footer-social-icon" title="LeetCode">
                <Code2 size={16} />
                <span>LeetCode</span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom-row">
          <p className="copyright-text">
            © {new Date().getFullYear()} {PERSONAL_DETAILS.fullName}. All rights reserved.
          </p>

          <button
            type="button"
            className="back-to-top-btn"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
};
