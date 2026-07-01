import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { projects } from '../data/portfolioData';
import { ArrowLeft, Github } from 'lucide-react';

const ProjectDetail = () => {
  const { projectId } = useParams();
  const project = projects.find(p => p.id === projectId);

  if (!project) {
    return (
      <div className="project-detail glass-panel" style={{textAlign:'center', padding: '4rem'}}>
        <h2>Project Not Found</h2>
        <Link to="/" className="back-link" style={{marginTop:'2rem'}}><ArrowLeft size={20}/> Back to Orbit</Link>
      </div>
    );
  }

  return (
    <div className="project-detail glass-panel">
      <Link to="/" className="back-link"><ArrowLeft size={20} /> Back to Orbit</Link>
      
      <div className="project-header">
        <h1>{project.name}</h1>
        {project.role && <p className="project-role" style={{fontSize: '1.1rem'}}>{project.role}</p>}
      </div>

      <div className="project-image-placeholder">
        [ Image: {project.imagePlaceholder} ]
      </div>

      <div className="project-full-desc">
        <p>{project.fullDescription}</p>
      </div>

      <div style={{marginTop: '3rem', textAlign: 'center'}}>
        <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="github-btn">
          <Github size={24} /> View Source Code
        </a>
      </div>
    </div>
  );
};

export default ProjectDetail;
