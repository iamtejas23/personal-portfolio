import React from 'react';
import './contact.css';
import { TbMail, TbMapPin, TbBrandLinkedin, TbBrandGithub, TbCopy, TbSend } from 'react-icons/tb';
import PageBoard from '../../components/PageBoard/PageBoard';
import useSEO from '../../hooks/useSEO';
import { showToast } from '../../components/Toast/Toast';
import { ROUTE_SEO } from '../../seo/seoConfig';

const ContactForm = () => {
  useSEO({
    ...ROUTE_SEO['/contact'],
  });

  return (
    <>
      <PageBoard marathi="संपर्क" title="Contact">
        Whether it's a project, a question, or just a hello, I'd love to hear from you.
      </PageBoard>
      <div className="wrap contact-grid">

        {/* Message form */}
        <div className="contact-form-wrap">
          <form
            action="https://formsubmit.co/tsmane8787@gmail.com"
            method="POST"
            className="contact-form"
          >
            <input type="hidden" name="_subject" value="New message from portfolio" />

            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                required
                autoComplete="name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="you@example.com"
                required
                autoComplete="email"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                placeholder="Tell me about your project or question…"
                rows={5}
                required
              />
            </div>

            <button type="submit" className="btn btn-solid btn-send">
              <TbSend aria-hidden="true" /> Send message
            </button>
          </form>
        </div>

        {/* Direct details */}
        <div className="contact-info">
          <div className="contact-details">
            <div className="contact-detail-item">
              <TbMail aria-hidden="true" />
              <a href="mailto:tsmane8787@gmail.com">tsmane8787@gmail.com</a>
              <button
                type="button"
                className="btn-copy-email"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText('tsmane8787@gmail.com');
                    showToast('Email copied');
                  } catch {
                    showToast('Could not copy — tap the email instead');
                  }
                }}
                aria-label="Copy email address"
              >
                <TbCopy aria-hidden="true" />
              </button>
            </div>
            <div className="contact-detail-item">
              <TbMapPin aria-hidden="true" />
              <span>Kolhapur, Maharashtra, India</span>
            </div>
            <div className="contact-detail-item">
              <TbBrandLinkedin aria-hidden="true" />
              <a
                href="https://www.linkedin.com/in/iamtejas23/"
                target="_blank"
                rel="noopener noreferrer"
              >
                linkedin.com/in/iamtejas23
              </a>
            </div>
            <div className="contact-detail-item">
              <TbBrandGithub aria-hidden="true" />
              <a
                href="https://github.com/iamtejas23"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/iamtejas23
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactForm;
