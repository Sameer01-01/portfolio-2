import React from 'react';
import { X, Download, FileText, CheckCircle2 } from 'lucide-react';
import { PERSONAL_DETAILS } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop animate-fade-in" onClick={onClose}>
      <div className="modal-card animate-scale-up" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-wrap">
            <div className="modal-icon-badge">
              <FileText size={20} />
            </div>
            <div>
              <h3 className="modal-title">{PERSONAL_DETAILS.fullName} — Resume</h3>
              <p className="modal-subtitle">B.Tech Computer Science & Engineering · SRM IST</p>
            </div>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          <div className="resume-snapshot-card">
            <h4>Resume Highlights</h4>
            <ul className="snapshot-list">
              <li>
                <CheckCircle2 size={16} className="text-accent" />
                <span><strong>Education:</strong> SRM IST, B.Tech CSE (2023–2027) · GPA 8.75/10</span>
              </li>
              <li>
                <CheckCircle2 size={16} className="text-accent" />
                <span><strong>Experience:</strong> Full Stack Intern @ Niramaya · ML Intern @ Real IT Solutions</span>
              </li>
              <li>
                <CheckCircle2 size={16} className="text-accent" />
                <span><strong>Achievements:</strong> 8 Hackathon wins · Technical Lead in 4 clubs</span>
              </li>
              <li>
                <CheckCircle2 size={16} className="text-accent" />
                <span><strong>Projects:</strong> Fitverse AI, 10xCoders, HR Workflow Manager, Retinopathy Detection</span>
              </li>
            </ul>
          </div>

          <p className="modal-info-note">
            Download the official resume document below.
          </p>

          <div className="modal-actions">
            <a
              href="/Sameer_Yadav_Resume.pdf"
              download="Sameer_Yadav_Resume.pdf"
              className="btn btn-primary modal-download-btn"
            >
              <Download size={18} />
              <span>Download PDF Resume</span>
            </a>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
