import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './UI/SectionHeading';

function About() {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <motion.div
          className="about-copy"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <SectionHeading
            eyebrow="About"
            title="Crafting interfaces with intention"
            description="I’m a Frontend Developer focused on building polished, accessible, and responsive experiences that balance design quality with dependable implementation."
            align="left"
          />

          <p>
            I specialize in creating modern web applications with React and JavaScript while keeping the experience practical, maintainable, and genuinely enjoyable for users.
          </p>
          <p>
            I also work comfortably with PHP, Laravel, MySQL, Python, and Java, but my strongest and most intentional focus remains frontend development, UI systems, and user-centered product design.
          </p>

          <div className="about-points">
            <span>Frontend-first mindset</span>
            <span>Strong UX instincts</span>
            <span>Continuous learner</span>
          </div>

          <div className="about-panels">
            <article className="card surface-card about-panel">
              <h3>Education</h3>
              <p>BS Computer Engineering · Central Luzon State University</p>
            </article>
            <article className="card surface-card about-panel">
              <h3>Career objective</h3>
              <p>Build meaningful interfaces that feel effortless for users and valuable for product teams.</p>
            </article>
          </div>
        </motion.div>

        <motion.div
          className="about-timeline"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <div className="timeline-stack">
            <article className="timeline-card card surface-card">
              <span className="timeline-period">2021 — Present</span>
              <h3>Computer Engineering Graduate</h3>
              <p>Built a strong foundation in problem solving, software fundamentals, and product-minded development.</p>
            </article>
            <article className="timeline-card card surface-card">
              <span className="timeline-period">2022 — Present</span>
              <h3>Frontend Developer</h3>
              <p>Created responsive websites and UI-focused projects with an emphasis on clarity, usability, and maintainability.</p>
            </article>
            <article className="timeline-card card surface-card">
              <span className="timeline-period">Always</span>
              <h3>Continuous growth</h3>
              <p>Actively improving my skills in React, modern UI systems, and responsible, high-quality frontend practices.</p>
            </article>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
