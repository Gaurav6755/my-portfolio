import React, { Suspense, lazy } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import './App.css';

// Optimization: Lazy loading page components
const About = lazy(() => import('./About'));
const Projects = lazy(() => import('./Projects'));
const Skills = lazy(() => import('./Skills'));
const Resume = lazy(() => import('./Resume'));
const Contact = lazy(() => import('./Contact'));

export default function App() {
  return (
    <div>
      {/* Navigation Bar */}
      <nav className="navbar">
        <h2>My Portfolio</h2>
        <div className="nav-links">
          <Link to="/">About</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/skills">Skills</Link>
          <Link to="/resume">Resume</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </nav>

      {/* Page Routing Views */}
      <main>
        <Suspense fallback={<div className="loading">Loading Page...</div>}>
          <Routes>
            <Route path="/" element={<About/>} />
            <Route path="/projects" element={<Projects/>} />
            <Route path="/skills" element={<Skills/>} />
            <Route path="/resume" element={<Resume/>} />
            <Route path="/contact" element={<Contact/>} />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}