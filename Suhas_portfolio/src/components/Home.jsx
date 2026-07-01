import React from 'react';
import { personalInfo } from '../data/portfolioData';
import Timeline from './Timeline';
import { Link } from 'react-router-dom';
import { Mail, Linkedin, Github, Phone, MapPin } from 'lucide-react';

const Home = () => {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="saturn-graphic"></div>
        <p>{personalInfo.bio}</p>
        <div className="contact-links">
          <a href={`mailto:${personalInfo.email}`}><Mail size={20} /> Email</a>
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={20} /> LinkedIn</a>
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer"><Github size={20} /> GitHub</a>
        </div>
        <div className="contact-links" style={{marginTop: '1rem', opacity: 0.8}}>
           <span><MapPin size={16} style={{marginRight:'5px'}}/>{personalInfo.location}</span>
           <span><Phone size={16} style={{marginRight:'5px'}}/>{personalInfo.phone}</span>
        </div>
      </section>

      <section className="experience-section">
        <h2 className="section-title">Career Orbit</h2>
        <Timeline />
      </section>

      <section className="projects-section">
        <h2 className="section-title">Project Realms</h2>
        <p style={{textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '2rem'}}>
          Select a realm to explore the projects within.
        </p>
        
        <div className="project-tabs-container">
          <Link to="/category/data-analyst" className="project-tab glass-panel">
            <div className="tab-icon">📊</div>
            <h3>Data Analyst</h3>
            <p>Explore Dashboards & Insights</p>
          </Link>
          
          <Link to="/category/ai-ml" className="project-tab glass-panel">
            <div className="tab-icon">🤖</div>
            <h3>AI / ML</h3>
            <p>Explore Predictive Models</p>
          </Link>
          
          <Link to="/category/rag" className="project-tab glass-panel">
            <div className="tab-icon">🧠</div>
            <h3>RAG</h3>
            <p>Explore LLM & Retrieval Apps</p>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
