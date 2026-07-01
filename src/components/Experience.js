import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './UI/SectionHeading';
import { experienceTimeline } from '../data/portfolioData';

function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Journey"
          title="Experience"
          description="A growing foundation in product-minded development, design detail, and polished delivery."
        />

        <div className="timeline">
          {experienceTimeline.map((item, index) => (
            <motion.article
              key={item.company}
              className="timeline-card card surface-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
            >
              <p className="timeline-period">{item.period}</p>
              <h3>{item.role}</h3>
              <h4>{item.company}</h4>
              <p>{item.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
