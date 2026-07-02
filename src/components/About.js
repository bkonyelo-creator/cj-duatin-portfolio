import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './UI/SectionHeading';
import { aboutContent, aboutTechCards } from '../data/portfolioData';

function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-shell">
          <motion.div
            className="about-image-card"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <img src="/images/prof.png" alt="Christine Joy Duatin" />
          </motion.div>

          <motion.div
            className="about-copy-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <SectionHeading
              eyebrow="About"
              title="Frontend Developer"
              description="I enjoy building clean and responsive websites with a strong focus on usability and design."
              align="left"
            />

            <div className="about-profile">
              <h3>{aboutContent.name}</h3>
              <p className="about-role">{aboutContent.education} • {aboutContent.role}</p>
              <p>{aboutContent.summary}</p>
              <p className="about-objective">Career goal: {aboutContent.careerObjective}</p>
            </div>

            <div className="about-highlights">
              <span>Responsive and user-friendly web interfaces</span>
              <span>Academic and personal projects using React, PHP, and Laravel</span>
              <span>Continuously learning modern frontend technologies</span>
            </div>

            <div className="about-tech-grid">
              {aboutTechCards.map((card) => (
                <article key={card.title} className="about-tech-card">
                  <div className="about-tech-icon">
                    <img src={card.logo} alt={card.title} />
                  </div>
                  <span>{card.title}</span>
                </article>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
