import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { projectsData, projectCategories } from '../data/portfolioData';
import { ArrowLeft } from 'lucide-react';

const ProjectCategory = () => {
  const { categoryId } = useParams();
  const category = projectCategories.find(c => c.id === categoryId);
  const projects = projectsData[categoryId] || [];

  if (!category) {
    return (
      <div className="project-detail glass-panel" style={{textAlign:'center', padding: '4rem'}}>
        <h2>Category Not Found</h2>
        <Link to="/" className="back-link" style={{marginTop:'2rem'}}><ArrowLeft size={20}/> Back to Orbit</Link>
      </div>
    );
  }

  return (
    <div className="category-page">
      <div style={{marginBottom: '2rem'}}>
        <Link to="/" className="back-link"><ArrowLeft size={20} /> Back to Orbit</Link>
      </div>
      
      <div className="project-header text-center">
        <h1>{category.title} Projects</h1>
        <p className="text-secondary" style={{marginTop: '1rem'}}>
          Here you will add your {category.title} projects. 
          Edit <code>src/data/portfolioData.js</code> to populate this list.
        </p>
      </div>

      {projects.length === 0 ? (
        <div className="glass-panel text-center" style={{padding: '4rem'}}>
          <h3 style={{color: 'var(--saturn-ring-2)'}}>No projects yet</h3>
          <p style={{marginTop: '1rem'}}>Add your projects in the portfolio data file to see them here.</p>
        </div>
      ) : (
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card glass-panel">
              <h3>{project.name}</h3>
              <p className="project-desc">{project.shortDesc}</p>
              {/* You can add image placeholder and links here later */}
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link" style={{color: 'var(--accent-color)'}}>
                View Project &rarr;
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectCategory;
