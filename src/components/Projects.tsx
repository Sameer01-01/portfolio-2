import React from 'react';
import {
  Trophy,
  FileText,
  CheckCircle,
  Activity,
  Layers,
  ArrowUpRight,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PROJECTS_LIST } from '../data/portfolioData';
import { GithubIcon } from './Icons';

export const Projects: React.FC = () => {
  const triggerConfetti = (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
      });
    } catch {
      // safe fallback
    }
  };

  return (
    <section id="projects" className="section-padding projects-section">
      <div className="container">
        <div className="section-title-wrap">
          <div className="section-pill">
            <Layers size={15} />
            <span>Featured Work</span>
          </div>
          <h2 className="section-heading">Projects</h2>
          <p className="section-description">
            Production-grade full-stack systems, deep learning research, and hackathon-winning software.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS_LIST.map((proj) => (
            <div key={proj.id} className="project-card">
              <div className="project-top-bar">
                <div className="project-meta-badges">
                  {proj.award && (
                    <button
                      type="button"
                      className="award-badge-pill"
                      onClick={triggerConfetti}
                      title="Click to celebrate!"
                    >
                      <Trophy size={14} className="trophy-gold" />
                      <span>{proj.award}</span>
                    </button>
                  )}
                  {proj.keyMetric && (
                    <span className="metric-badge-pill">
                      <Activity size={14} />
                      <span>{proj.keyMetric}</span>
                    </span>
                  )}
                </div>

                <div className="project-links-group">
                  {proj.researchPaperUrl && (
                    <a
                      href={proj.researchPaperUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-action-link paper-link"
                      title="Read Research Paper"
                    >
                      <FileText size={15} />
                      <span>Research Paper</span>
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                  <a
                    href={proj.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-action-link github-link"
                    title="View GitHub Repository"
                  >
                    <GithubIcon size={16} />
                    <span>GitHub Repo</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>

              <div className="project-header">
                <h3 className="project-title">{proj.title}</h3>
              </div>

              <div className="project-bullets-container">
                {proj.bullets.map((bullet, bIdx) => {
                  const hasResearchPaperMention =
                    proj.researchPaperUrl && bullet.includes('Research Paper');

                  if (hasResearchPaperMention) {
                    const parts = bullet.split('Research Paper');
                    return (
                      <div key={bIdx} className="project-bullet-item">
                        <CheckCircle size={16} className="bullet-check" />
                        <p className="bullet-content">
                          {parts[0]}
                          <a
                            href={proj.researchPaperUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-research-paper-link"
                          >
                            Research Paper
                          </a>
                          {parts[1]}
                        </p>
                      </div>
                    );
                  }

                  return (
                    <div key={bIdx} className="project-bullet-item">
                      <CheckCircle size={16} className="bullet-check" />
                      <p className="bullet-content">{bullet}</p>
                    </div>
                  );
                })}
              </div>

              {proj.techMentioned && proj.techMentioned.length > 0 && (
                <div className="project-tech-tags">
                  <span className="tags-label">Technologies:</span>
                  <div className="tags-flex">
                    {proj.techMentioned.map((tech, tIdx) => (
                      <span key={tIdx} className="tech-badge">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
