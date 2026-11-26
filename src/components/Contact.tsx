import React, { useState } from 'react';
import {
  Mail,
  Phone,
  Code2,
  ExternalLink,
  Copy,
  Check,
  Send,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import { PERSONAL_DETAILS } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './Icons';

export const Contact: React.FC = () => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const copyToClipboard = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailSubject = encodeURIComponent(
      formData.subject || `Portfolio Contact from ${formData.name || 'Visitor'}`
    );
    const emailBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${PERSONAL_DETAILS.email}?subject=${emailSubject}&body=${emailBody}`;
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="section-padding contact-section">
      <div className="container">
        <div className="section-title-wrap">
          <div className="section-pill">
            <MessageSquare size={15} />
            <span>Get in Touch</span>
          </div>
          <h2 className="section-heading">Contact</h2>
          <p className="section-description">
            Feel free to reach out for internship opportunities, collaborations, or technical discussions.
          </p>
        </div>

        <div className="contact-main-grid">
          {/* Left Column: Direct Contact Info & Socials */}
          <div className="contact-info-panel">
            <h3 className="panel-heading">Direct Channels</h3>
            <p className="panel-description">
              You can contact me directly via email or phone, or connect with me on professional networks.
            </p>

            <div className="contact-cards-stack">
              {/* Email Card */}
              <div className="contact-channel-card">
                <div className="channel-icon-wrap email-wrap">
                  <Mail size={20} />
                </div>
                <div className="channel-text-wrap">
                  <span className="channel-label">Email</span>
                  <a
                    href={`mailto:${PERSONAL_DETAILS.email}`}
                    className="channel-value"
                  >
                    {PERSONAL_DETAILS.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="channel-copy-btn"
                  onClick={() => copyToClipboard(PERSONAL_DETAILS.email, 'email')}
                  title="Copy email address"
                >
                  {copiedField === 'email' ? (
                    <Check size={16} className="text-success" />
                  ) : (
                    <Copy size={16} />
                  )}
                </button>
              </div>

              {/* Phone Card */}
              <div className="contact-channel-card">
                <div className="channel-icon-wrap phone-wrap">
                  <Phone size={20} />
                </div>
                <div className="channel-text-wrap">
                  <span className="channel-label">Phone</span>
                  <a
                    href={`tel:${PERSONAL_DETAILS.phone}`}
                    className="channel-value"
                  >
                    {PERSONAL_DETAILS.phone}
                  </a>
                </div>
                <button
                  type="button"
                  className="channel-copy-btn"
                  onClick={() => copyToClipboard(PERSONAL_DETAILS.phone, 'phone')}
                  title="Copy phone number"
                >
                  {copiedField === 'phone' ? (
                    <Check size={16} className="text-success" />
                  ) : (
                    <Copy size={16} />
                  )}
                </button>
              </div>
            </div>

            {/* Social & Coding Profiles */}
            <h4 className="profiles-heading">Profiles & Portfolios</h4>
            <div className="social-links-grid">
              <a
                href={PERSONAL_DETAILS.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="social-profile-card linkedin-card"
              >
                <div className="profile-icon-cell">
                  <LinkedinIcon size={20} />
                </div>
                <div className="profile-details-cell">
                  <span className="profile-name">LinkedIn</span>
                  <span className="profile-handle">in/sameer001</span>
                </div>
                <ExternalLink size={15} className="external-link-arrow" />
              </a>

              <a
                href={PERSONAL_DETAILS.gitHub}
                target="_blank"
                rel="noopener noreferrer"
                className="social-profile-card github-card"
              >
                <div className="profile-icon-cell">
                  <GithubIcon size={20} />
                </div>
                <div className="profile-details-cell">
                  <span className="profile-name">GitHub</span>
                  <span className="profile-handle">@Sameer01-01</span>
                </div>
                <ExternalLink size={15} className="external-link-arrow" />
              </a>

              <a
                href={PERSONAL_DETAILS.leetCode}
                target="_blank"
                rel="noopener noreferrer"
                className="social-profile-card leetcode-card"
              >
                <div className="profile-icon-cell">
                  <Code2 size={20} />
                </div>
                <div className="profile-details-cell">
                  <span className="profile-name">LeetCode</span>
                  <span className="profile-handle">@hisameer</span>
                </div>
                <ExternalLink size={15} className="external-link-arrow" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Send Message Form */}
          <div className="contact-form-panel">
            <h3 className="panel-heading">Send a Message</h3>
            <p className="panel-description">
              Have an opportunity or question? Send a note directly to my inbox.
            </p>

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="e.g. John Doe"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject" className="form-label">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  placeholder="Opportunity / Collaboration / Inquiries"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Type your message here..."
                  value={formData.message}
                  onChange={handleInputChange}
                  className="form-textarea"
                ></textarea>
              </div>

              <button type="submit" className="form-submit-btn">
                <Send size={16} />
                <span>Send Message to {PERSONAL_DETAILS.email}</span>
              </button>

              {formSubmitted && (
                <div className="form-success-banner animate-fade-in">
                  <Sparkles size={16} />
                  <span>Drafted email opened! You can send it directly from your email client.</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
