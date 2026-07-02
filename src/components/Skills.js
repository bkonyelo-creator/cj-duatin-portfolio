import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './UI/SectionHeading';
import { skillCards } from '../data/portfolioData';

function Skills() {
  return (
    <section id="skills" className="section section-soft">
      <div className="container">
        <SectionHeading
          eyebrow="Capabilities"
          title="Programming Languages & Design Tools"
          description="A practical mix of languages, frameworks, and design tools I use to build responsive and modern web applications."
        />

        <div className="skill-grid">
          {skillCards.map((card, index) => (
            <motion.article
              key={card.title}
              className="card surface-card skill-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
            >
              <div className="skill-logo">
                <img src={card.logo} alt={`${card.title} logo`} />
              </div>
              <h3>{card.title}</h3>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
