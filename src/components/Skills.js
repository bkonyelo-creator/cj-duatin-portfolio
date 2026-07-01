import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './UI/SectionHeading';
import { skillGroups } from '../data/portfolioData';

function Skills() {
  return (
    <section id="skills" className="section section-soft">
      <div className="container">
        <SectionHeading
          eyebrow="Capabilities"
          title="Skills"
          description="A balanced mix of frontend craft, thoughtful UI decisions, and practical engineering foundations."
        />

        <div className="skill-grid">
          {skillGroups.map((group, index) => (
            <motion.article
              key={group.title}
              className="card surface-card skill-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
            >
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
