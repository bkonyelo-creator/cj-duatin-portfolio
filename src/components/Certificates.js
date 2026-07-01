import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './UI/SectionHeading';

const certificates = [
  {
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    detail: 'Focused on modern layout, semantics, and accessible interface practices.',
  },
  {
    title: 'Modern JavaScript Concepts',
    issuer: 'Frontend Learning Path',
    detail: 'Strengthened fundamentals around ES6+, components, and state-driven interfaces.',
  },
  {
    title: 'UI/UX Foundations',
    issuer: 'Design Practice',
    detail: 'Explored usability, information hierarchy, and polished interaction design.',
  },
];

function Certificates() {
  return (
    <section id="certificates" className="section section-soft">
      <div className="container">
        <SectionHeading
          eyebrow="Growth"
          title="Certificates"
          description="A snapshot of the learning path that supports my frontend craft and design thinking."
        />

        <div className="cert-grid">
          {certificates.map((certificate, index) => (
            <motion.article
              key={certificate.title}
              className="card certificate-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <div className="certificate-badge">0{index + 1}</div>
              <h3>{certificate.title}</h3>
              <p className="certificate-issuer">{certificate.issuer}</p>
              <p>{certificate.detail}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certificates;
