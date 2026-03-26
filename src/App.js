import React from 'react';
import Navbar from './components/Navbar.js';
import Home from './components/Home.js';
import About from './components/About.js';
import Projects from './components/Projects.js';
import Contact from './components/Contact.js';
import './css/customStyle.css';

function App() {
  return (
    <>
      {/* Navbar */}
      <Navbar />
      <main className="main-content">
        <section id="home"><Home /></section>
        <section id="about"><About /></section>
        <section id="projects"><Projects /></section>
        <section id="contact"><Contact /></section>
      </main>

      {/* Footer */}
      <footer className="footer-section text-center">
        <p className="mb-2">
          © {new Date().getFullYear()} Christine Duatin. All Rights Reserved.
        </p>
      </footer>
    </>
  );
}

export default App;
