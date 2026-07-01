import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { heroPill, highlights } from '../data/portfolioData';

const editorSnippet = `export const developer = () => ({
  name: "Christine Joy Duatin",
  role: "Frontend Developer",
  education: "BS Information Technology",
  location: "Philippines",
  specializesIn: ["React", "JavaScript", "UI Systems", "Responsive Design"],
  familiarWith: ["PHP", "Laravel", "Python", "Java", "MySQL"],
  currentlyLearning: ["Next.js", "TypeScript"],
  philosophy: "Build beautiful experiences before adding complexity."
});`;

function tokenizeCode(text) {
  const tokens = text.split(/("[^"]*"|[A-Za-z_$][\w$]*|[{}()[\],.;:=<>+-/]+)/g).filter(Boolean);

  return tokens.map((token, index) => {
    const isString = /^".*"$/.test(token);
    const isKeyword = ['export', 'const', 'developer', 'return', 'name', 'role', 'education', 'location', 'specializesIn', 'familiarWith', 'currentlyLearning', 'philosophy'].includes(token);

    let className = 'editor-token-plain';
    if (isString) className = 'editor-token-string';
    if (isKeyword) className = 'editor-token-keyword';

    return (
      <span key={`${token}-${index}`} className={className}>
        {token}
      </span>
    );
  });
}

function Home() {
  const [typedText, setTypedText] = useState('');

  useEffect(() => {
    if (process.env.NODE_ENV === 'test') {
      setTypedText(editorSnippet);
      return undefined;
    }

    let index = 0;
    const timer = window.setInterval(() => {
      setTypedText((prev) => {
        const next = prev + editorSnippet[index];
        index += 1;
        if (index >= editorSnippet.length) {
          window.clearInterval(timer);
        }
        return next;
      });
    }, 14);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="hero-pill">{heroPill}</p>
          <h1>
            Hello, I’m <span>Christine Joy Duatin</span>.
          </h1>
          <p className="hero-intro">
            I craft thoughtful, modern web experiences with a strong focus on React, UI clarity, and premium product feel.
          </p>
          <p className="hero-description">
            I’m a Frontend Developer and BS Information Technology graduate who turns product ideas into polished, accessible interfaces with calm confidence.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              View projects
            </a>
            <a className="btn btn-secondary" href="/files/christine-duatin-resume.pdf" download>
              Download resume
            </a>
          </div>

          <ul className="hero-highlights" aria-label="Key strengths">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className="social-links" aria-label="Social links">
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
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6.94 8.5A1.56 1.56 0 1 0 6.94 5.38a1.56 1.56 0 0 0 0 3.12ZM5.5 9.75h2.88V18H5.5V9.75Zm4.82 0h2.76v1.12h.04c.38-.72 1.32-1.48 2.72-1.48 2.91 0 3.44 1.91 3.44 4.4V18h-2.88v-7.4c0-1.76-.03-4.02-2.45-4.02-2.46 0-2.84 1.92-2.84 3.9V18H10.32V9.75Z" />
              </svg>
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-media"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
        >
          <div className="hero-profile-card">
            <img src="/images/prof.png" alt="Christine Joy Duatin" />
            <div className="hero-profile-copy">
              <p className="hero-profile-label">Currently shaping</p>
              <h3>Premium frontend experiences</h3>
            </div>
          </div>

          <div className="hero-card">
            <div className="editor-shell">
              <div className="editor-topbar">
                <div className="window-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span>developer.tsx</span>
              </div>
              <div className="editor-body">
                <div className="editor-line-numbers" aria-hidden="true">
                  {Array.from({ length: 14 }, (_, index) => (
                    <span key={index}>{index + 1}</span>
                  ))}
                </div>
                <pre className="editor-code">
                  {typedText.split('\n').map((line, lineIndex) => (
                    <React.Fragment key={`${lineIndex}-${line}`}>
                      {lineIndex > 0 && '\n'}
                      {tokenizeCode(line)}
                    </React.Fragment>
                  ))}
                  <span className="editor-cursor" />
                </pre>
              </div>
            </div>
            <div className="hero-metric">
              <strong>4+</strong>
              <span>frontend projects delivered</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Home;
