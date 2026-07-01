import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './UI/SectionHeading';
import { contactDetails } from '../data/portfolioData';

const initialState = { name: '', email: '', message: '' };

function Contact() {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim()) nextErrors.email = 'Please enter your email address.';
    if (!form.message.trim()) nextErrors.message = 'Please share a short message.';

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatusMessage('');
      return;
    }

    setStatusMessage('Thanks for reaching out. I will get back to you shortly.');
    setForm(initialState);
    setErrors({});
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Get in touch"
          title="Contact"
          description="Open to thoughtful collaborations, freelance work, and conversations about polished interfaces."
        />

        <div className="contact-grid">
          <motion.form
            className="card surface-card contact-form"
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35 }}
          >
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" value={form.name} onChange={handleChange} aria-invalid={Boolean(errors.name)} />
              {errors.name && <p className="field-error">{errors.name}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" value={form.email} onChange={handleChange} aria-invalid={Boolean(errors.email)} />
              {errors.email && <p className="field-error">{errors.email}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" value={form.message} onChange={handleChange} aria-invalid={Boolean(errors.message)} />
              {errors.message && <p className="field-error">{errors.message}</p>}
            </div>

            <button className="btn btn-primary" type="submit">
              Send message
            </button>
            {statusMessage && (
              <p className="status-message" role="status">
                {statusMessage}
              </p>
            )}
          </motion.form>

          <motion.div
            className="card surface-card contact-details"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.08 }}
          >
            <h3>Let’s connect</h3>
            <p>Available for thoughtful frontend work, collaborative product ideas, and polished interfaces.</p>

            <ul>
              {contactDetails.map((detail) => (
                <li key={detail.label}>
                  <strong>{detail.label}</strong>
                  <a href={detail.href}>{detail.value}</a>
                </li>
              ))}
            </ul>

            <div className="social-links compact" aria-label="Additional contact links">
              <a href="mailto:duatinchristine5@gmail.com" aria-label="Email">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Zm0 2 8 5 8-5" />
                </svg>
              </a>
              <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 6.57 2 12.26c0 4.5 2.87 8.32 6.84 9.68.5.1.68-.22.68-.48v-1.7c-2.78.62-3.37-1.2-3.37-1.2-.45-1.17-1.1-1.48-1.1-1.48-.9-.63.07-.62.07-.62 1 .07 1.53 1.04 1.53 1.04.89 1.55 2.34 1.1 2.91.84.09-.66.35-1.1.63-1.35-2.23-.26-4.57-1.14-4.57-5.07 0-1.12.39-2.03 1.03-2.75-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.05A9.4 9.4 0 0 1 12 6.8c.85 0 1.7.12 2.49.34 1.9-1.32 2.74-1.05 2.74-1.05.55 1.38.2 2.4.1 2.65.64.72 1.03 1.63 1.03 2.75 0 3.95-2.35 4.8-4.58 5.06.36.32.68.94.68 1.9v2.81c0 .27.18.59.69.49A10.28 10.28 0 0 0 22 12.26C22 6.57 17.52 2 12 2Z" />
                </svg>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
