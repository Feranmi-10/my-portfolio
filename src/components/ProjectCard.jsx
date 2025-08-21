import React from 'react';
import './ProjectCard.css';

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">
      <div className="project-image">
        <div className="image-placeholder">
          <img style={{width: '550px'}} src={project.image} alt="" />
        </div>
      </div>
      <div className="project-content">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="technologies">
          {project.technologies.map((tech, index) => (
            <span key={index} className="tech-tag">{tech}</span>
          ))}
        </div>
        <div className="project-links">
          <a href={project.liveUrl} className="project-link">Live Demo</a>
          <a href={project.githubUrl} className="project-link">GitHub</a>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;