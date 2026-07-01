import React from 'react';
import { jobs } from '../data/portfolioData';

const Timeline = () => {
  return (
    <div className="marvel-timeline">
      <div className="timeline-center-line"></div>
      
      {jobs.map((job) => {
        // Internships on the left, Fulltime on the right
        const sideClass = job.type === 'Internship' ? 'left-side' : 'right-side';
        
        return (
          <div key={job.id} className={`timeline-container ${sideClass}`}>
            <div className="timeline-content glass-panel">
              <span className={`job-badge ${job.type.toLowerCase()}`}>{job.type}</span>
              <h3>{job.title}</h3>
              <h4>{job.company}</h4>
              <div className="timeline-date">{job.period}</div>
              <p>{job.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Timeline;
