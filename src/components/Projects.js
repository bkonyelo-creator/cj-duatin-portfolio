import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './UI/SectionHeading';
import { projects } from '../data/portfolioData';

function Projects() {
  return (
    <section id="projects" className="section section-soft">
      <div className="container">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects"
          description="A sample of practical work shaped around usability, clarity, and dependable implementation."
        />

        <div className="project-grid">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              className="card project-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
            >
              <div className="project-image-wrap">
                <img src={project.image} alt={project.title} className="project-image" />
                {project.featured && <span className="project-badge">Featured</span>}
              </div>
              <div className="project-body">
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-actions">
                  <a className="project-link" href={project.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                  <a className="project-link" href={project.demo} target="_blank" rel="noreferrer">
                    Live demo
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
