import React from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar.js';
import Home from './components/Home.js';
import About from './components/About.js';
import Skills from './components/Skills.js';
import Projects from './components/Projects.js';
import Experience from './components/Experience.js';
import Certificates from './components/Certificates.js';
import Contact from './components/Contact.js';
import ThemeToggle from './components/UI/ThemeToggle.js';
import ScrollProgress from './components/UI/ScrollProgress.js';
import useTheme from './hooks/useTheme.js';
import './css/customStyle.css';

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="app-shell">
      <ScrollProgress />
      <Navbar />
      <div className="theme-toggle-shell">
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      </div>

      <motion.main
        className="main-content"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <Home />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certificates />
        <Contact />
      </motion.main>

      <footer className="footer">
        <div className="container footer-inner">
          <p>© {new Date().getFullYear()} Christine Duatin. Crafted with care.</p>
          <a href="#home">Back to top</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
