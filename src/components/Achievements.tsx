import React from 'react';
import {
  Trophy,
  Users,
  Award,
  Sparkles,
  Medal,
  Crown,
  Star,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ACHIEVEMENTS_DATA } from '../data/portfolioData';

export const Achievements: React.FC = () => {
  const triggerConfetti = (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      confetti({
        particleCount: 65,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch {
      // safe fallback
    }
  };

  const getRankBadge = (result: string) => {
    if (result.includes('First')) {
      return (
        <span className="rank-badge gold-rank">
          <Crown size={15} />
          {result}
        </span>
      );
    }
    if (result.includes('Second')) {
      return (
        <span className="rank-badge silver-rank">
          <Medal size={15} />
          {result}
        </span>
      );
    }
    return (
      <span className="rank-badge bronze-rank">
        <Award size={15} />
        {result}
      </span>
    );
  };

  return (
    <section id="achievements" className="section-padding achievements-section">
      <div className="container">
        <div className="section-title-wrap">
          <div className="section-pill">
            <Trophy size={15} />
            <span>Honors & Milestones</span>
          </div>
          <h2 className="section-heading">Achievements</h2>
          <p className="section-description">
            Recognitions in competitive hackathons and campus technical leadership.
          </p>
        </div>

        {/* Verbatim Achievement Highlights */}
        <div className="verbatim-achievements-grid">
          <div className="verbatim-card leadership-card">
            <div className="verbatim-icon-box">
              <Users size={24} className="icon-lead" />
            </div>
            <div className="verbatim-text-box">
              <span className="verbatim-tag">Technical Leadership</span>
              <p className="verbatim-statement">
                {ACHIEVEMENTS_DATA.technicalLeadership}
              </p>
            </div>
          </div>

          <div className="verbatim-card membership-card">
            <div className="verbatim-icon-box">
              <Users size={24} className="icon-member" />
            </div>
            <div className="verbatim-text-box">
              <span className="verbatim-tag">Technical Membership</span>
              <p className="verbatim-statement">
                {ACHIEVEMENTS_DATA.technicalMembership}
              </p>
            </div>
          </div>

          <div className="verbatim-card hackathon-card">
            <div className="verbatim-icon-box">
              <Trophy size={24} className="icon-trophy" />
            </div>
            <div className="verbatim-text-box">
              <span className="verbatim-tag">Hackathon Achievements</span>
              <p className="verbatim-statement">
                {ACHIEVEMENTS_DATA.hackathonAchievements}
              </p>
            </div>
          </div>
        </div>

        {/* Highlighted Hackathon Awards Showcase */}
        <div className="hackathon-showcase-container">
          <div className="showcase-header">
            <div className="showcase-header-left">
              <div className="trophy-sparkle-circle" onClick={triggerConfetti} title="Click for celebration!">
                <Trophy size={22} className="trophy-gold" />
              </div>
              <div>
                <h3 className="showcase-title">Named Hackathon Awards</h3>
                <p className="showcase-sub">
                  Highlighting podium finishes across competitive hackathons
                </p>
              </div>
            </div>

            <button
              type="button"
              className="celebrate-btn"
              onClick={triggerConfetti}
            >
              <Sparkles size={16} />
              <span>Celebrate Wins</span>
            </button>
          </div>

          <div className="awards-cards-grid">
            {ACHIEVEMENTS_DATA.namedAwards.map((item, idx) => (
              <div key={idx} className="award-display-card">
                <div className="award-card-header">
                  {getRankBadge(item.result)}
                  <span className="award-card-index">0{idx + 1}</span>
                </div>

                <h4 className="award-hackathon-name">{item.hackathon}</h4>

                <div className="award-project-link-box">
                  <span className="award-project-label">Winning Project:</span>
                  <a href="#projects" className="award-project-name">
                    <strong>{item.project}</strong>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Table format representation as requested */}
          <div className="awards-table-wrapper">
            <table className="awards-table">
              <thead>
                <tr>
                  <th>Hackathon</th>
                  <th>Result</th>
                  <th>Project</th>
                </tr>
              </thead>
              <tbody>
                {ACHIEVEMENTS_DATA.namedAwards.map((item, idx) => (
                  <tr key={idx}>
                    <td className="table-hackathon-cell">
                      <Star size={14} className="star-icon" />
                      <span>{item.hackathon}</span>
                    </td>
                    <td>{getRankBadge(item.result)}</td>
                    <td className="table-project-cell">{item.project}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="awards-disclaimer-note">
            <p>{ACHIEVEMENTS_DATA.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
