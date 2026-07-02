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
          description="If you have an opportunity for frontend work or want to discuss a product, feel free to connect."
        />

        <div className="contact-grid">
          <motion.div
            className="contact-summary"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35 }}
          >
            <h3>Need a project-ready frontend page?</h3>
            <p className="contact-summary-text">Share a quick brief and I’ll reply fast. I’m available for entry-level roles, site updates, and polished UI work.</p>

            <div className="contact-code-block">
              <span>$</span>
              <a href="mailto:duatinchristine5@gmail.com">mailto:duatinchristine5@gmail.com</a>
            </div>

            <a className="btn btn-primary contact-action" href="mailto:duatinchristine5@gmail.com">
              Email me
            </a>
          </motion.div>

          <motion.div
            className="card contact-details"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.08 }}
          >
            <h3>Contact details</h3>
            <p>Simple information for recruiters and collaborators.</p>

            <ul>
              {contactDetails.map((detail) => (
                <li key={detail.label}>
                  <strong>{detail.label}</strong>
                  {detail.href ? (
                    <a href={detail.href} target={detail.href.startsWith('http') ? '_blank' : '_self'} rel={detail.href.startsWith('http') ? 'noreferrer' : undefined}>
                      {detail.value}
                    </a>
                  ) : (
                    <span>{detail.value}</span>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
