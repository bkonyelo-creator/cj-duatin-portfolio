import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './UI/SectionHeading';
import { certifications } from '../data/portfolioData';

function Certificates() {
  return (
    <section id="certifications" className="section section-soft">
      <div className="container">
        <SectionHeading
          eyebrow="Learning"
          title="Certifications"
          description="A clean showcase of verified training and completed certificate programs."
        />

        <div className="cert-grid">
          {certifications.map((cert, index) => (
            <motion.article
              key={cert.title}
              className="card certificate-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
            >
              <div className="certificate-badge">{index + 1}</div>
              <h3>{cert.title}</h3>
              <p className="certificate-issuer">{cert.issuer}</p>
              {cert.issueDate && <p className="certificate-meta">Issued: {cert.issueDate}</p>}
              {cert.courseHours && <p className="certificate-meta">Course hours: {cert.courseHours}</p>}
              <p>{cert.detail}</p>
              <div className="certificate-actions">
                {cert.link && cert.link !== '#' ? (
                  <a className="btn btn-secondary certificate-button" href={cert.link} target="_blank" rel="noreferrer">
                    View Certificate
                  </a>
                ) : null}
                {cert.credlyLink && (
                  <a className="project-link" href={cert.credlyLink} target="_blank" rel="noreferrer">
                    View Credly badge
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certificates;
