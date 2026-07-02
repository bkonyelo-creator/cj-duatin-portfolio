import { useEffect, useState } from 'react';
import './css/customStyle.css';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Contact from './components/Contact';

function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = window.localStorage.getItem('portfolio-theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia('(pointer: fine)').matches) {
      return undefined;
    }

    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    const outline = document.createElement('div');
    outline.className = 'cursor-outline';
    document.body.append(dot, outline);

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = null;

    const animate = () => {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      dot.style.transform = `translate(${currentX}px, ${currentY}px) translate(-50%, -50%)`;
      outline.style.transform = `translate(${currentX}px, ${currentY}px) translate(-50%, -50%)`;
      rafId = window.requestAnimationFrame(animate);
    };

    const handleMove = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
    };

    const handleHover = (event) => {
      const target = event.target instanceof Element && event.target.closest('a, button, input, textarea, select, .project-card, .certificate-card, .hero-card');
      outline.classList.toggle('hovered', Boolean(target));
    };

    const handleLeave = () => {
      outline.classList.remove('hovered');
    };

    document.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseover', handleHover);
    document.addEventListener('mouseout', handleHover);
    window.addEventListener('mouseleave', handleLeave);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseover', handleHover);
      document.removeEventListener('mouseout', handleHover);
      window.removeEventListener('mouseleave', handleLeave);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      dot.remove();
      outline.remove();
    };
  }, []);

  const toggleTheme = () => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="app-shell">
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main className="main-content">
        <Home />
        <About />
        <Projects />
        <Certificates />
        <Contact />
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>Christine Joy Duatin © {new Date().getFullYear()}</span>
          <div className="social-links compact" aria-label="Social links">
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
        </div>
      </footer>
    </div>
  );
}

export default App;
