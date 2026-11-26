import React, { useState } from 'react';
import {
  Mail,
  Phone,
  Code2,
  ExternalLink,
  Download,
  ArrowRight,
  Trophy,
  Users,
  Briefcase,
  Layers,
  Award,
  GraduationCap,
  Copy,
  Check,
} from 'lucide-react';
import { PERSONAL_DETAILS, STAT_HIGHLIGHTS } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './Icons';

interface HeroProps {
  onDownloadResumeClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onDownloadResumeClick }) => {
  const [copiedType, setCopiedType] = useState<string | null>(null);

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const getStatIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Trophy className="stat-icon trophy-color" size={20} />;
      case 1:
        return <Users className="stat-icon lead-color" size={20} />;
      case 2:
        return <Users className="stat-icon member-color" size={20} />;
      case 3:
        return <Briefcase className="stat-icon intern-color" size={20} />;
      case 4:
        return <Layers className="stat-icon project-color" size={20} />;
      case 5:
        return <Award className="stat-icon cert-color" size={20} />;
      case 6:
        return <GraduationCap className="stat-icon gpa-color" size={20} />;
      default:
        return <Code2 className="stat-icon" size={20} />;
    }
  };

  return (
    <section id="hero" className="hero-section">
      <div className="hero-glow-blob blob-1"></div>
      <div className="hero-glow-blob blob-2"></div>

      <div className="container hero-container">
        <div className="hero-badge-wrapper">
          <div className="hero-badge">
            <span className="badge-pulse"></span>
            <span>B.Tech CSE · SRM Institute of Science & Technology (2023 – 2027)</span>
          </div>
        </div>

        <h1 className="hero-title">
          Hi, I'm <span className="gradient-text">{PERSONAL_DETAILS.fullName}</span>
        </h1>

        <p className="hero-subtitle">
          Computer Science undergraduate with hands-on experience in{' '}
          <strong className="highlight-text">Full-Stack Development</strong>,{' '}
          <strong className="highlight-text">Machine Learning</strong>,{' '}
          <strong className="highlight-text">Deep Learning</strong>, and{' '}
          <strong className="highlight-text">AI-driven applications</strong>.
        </p>

        {/* Contact Links & Badges Bar */}
        <div className="hero-contact-row">
          <a
            href={`mailto:${PERSONAL_DETAILS.email}`}
            className="hero-contact-pill"
            title="Send Email"
          >
            <Mail size={16} />
            <span>{PERSONAL_DETAILS.email}</span>
          </a>

          <div className="hero-contact-pill-group">
            <a
              href={`tel:${PERSONAL_DETAILS.phone}`}
              className="hero-contact-pill"
              title="Call Direct"
            >
              <Phone size={16} />
              <span>{PERSONAL_DETAILS.phone}</span>
            </a>
            <button
              type="button"
              className="copy-mini-btn"
              onClick={() => handleCopy(PERSONAL_DETAILS.phone, 'phone')}
              title="Copy phone number"
            >
              {copiedType === 'phone' ? <Check size={13} className="text-success" /> : <Copy size={13} />}
            </button>
          </div>

          <a
            href={PERSONAL_DETAILS.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-contact-pill social-pill linkedin-pill"
            title="LinkedIn Profile"
          >
            <LinkedinIcon size={16} />
            <span>LinkedIn</span>
            <ExternalLink size={13} className="ext-icon" />
          </a>

          <a
            href={PERSONAL_DETAILS.gitHub}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-contact-pill social-pill github-pill"
            title="GitHub Profile"
          >
            <GithubIcon size={16} />
            <span>GitHub</span>
            <ExternalLink size={13} className="ext-icon" />
          </a>

          <a
            href={PERSONAL_DETAILS.leetCode}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-contact-pill social-pill leetcode-pill"
            title="LeetCode Profile"
          >
            <Code2 size={16} />
            <span>LeetCode</span>
            <ExternalLink size={13} className="ext-icon" />
          </a>
        </div>

        {/* Action Buttons */}
        <div className="hero-actions-row">
          <a href="#projects" className="btn btn-primary">
            <span>Explore Projects</span>
            <ArrowRight size={17} />
          </a>

          <a href="#contact" className="btn btn-secondary">
            <span>Get in Touch</span>
          </a>

          <button
            type="button"
            className="btn btn-outline"
            onClick={onDownloadResumeClick}
          >
            <Download size={16} />
            <span>Download Resume</span>
          </button>
        </div>

        {/* Highlight Stats Grid */}
        <div className="hero-stats-wrapper">
          <div className="stats-section-header">
            <span className="stats-header-line"></span>
            <span className="stats-header-title">KEY HIGHLIGHT STATS</span>
            <span className="stats-header-line"></span>
          </div>

          <div className="stats-grid">
            {STAT_HIGHLIGHTS.map((stat, idx) => (
              <div key={idx} className="stat-card">
                <div className="stat-header">
                  <span className="stat-number">{stat.value}</span>
                  {getStatIcon(idx)}
                </div>
                <h3 className="stat-label">{stat.label}</h3>
                {stat.subtext && <p className="stat-subtext">{stat.subtext}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
