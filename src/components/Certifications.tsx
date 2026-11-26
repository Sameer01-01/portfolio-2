import React from 'react';
import { Award, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { CERTIFICATIONS_LIST } from '../data/portfolioData';

export const Certifications: React.FC = () => {
  const getCertIssuer = (name: string) => {
    if (name.includes('Oracle')) return 'Oracle Cloud Infrastructure';
    if (name.includes('Cisco')) return 'Cisco Networking Academy';
    return 'Machine Learning Certification';
  };

  return (
    <section id="certifications" className="section-padding certifications-section">
      <div className="container">
        <div className="section-title-wrap">
          <div className="section-pill">
            <Award size={15} />
            <span>Credentials</span>
          </div>
          <h2 className="section-heading">Certifications</h2>
          <p className="section-description">
            Verified credentials in Generative AI, Data Science, Networking, and Machine Learning.
          </p>
        </div>

        <div className="certifications-grid">
          {CERTIFICATIONS_LIST.map((cert) => (
            <div key={cert.id} className="certification-card">
              <div className="cert-card-header">
                <div className="cert-badge-icon">
                  <ShieldCheck size={22} className="shield-icon" />
                </div>
                <span className="cert-number">#0{cert.id}</span>
              </div>

              <div className="cert-card-body">
                <span className="cert-issuer">{getCertIssuer(cert.name)}</span>
                <h3 className="cert-title">{cert.name}</h3>
              </div>

              <div className="cert-card-footer">
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-view-btn"
                  title={`View Certificate: ${cert.name}`}
                >
                  <span>Click to view</span>
                  <ArrowUpRight size={15} className="arrow-icon" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
