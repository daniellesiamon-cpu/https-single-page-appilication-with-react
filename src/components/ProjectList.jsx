import React from 'react';

function ProjectCard({ project }) {
  return (
    <div className="project-card">
      <div className="card-image-wrapper">
        <img src={project.image} alt={project.title} className="card-image" />
        <span className="card-badge">{project.category || 'Web App'}</span>
      </div>
      <div className="card-body">
        <h4 className="card-title">{project.title}</h4>
        <p className="card-description">{project.description}</p>
        {project.link ? (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="card-button"
          >
            View Code & Project →
          </a>
        ) : (
          <span className="no-link">No link available</span>
        )}
      </div>
    </div>
  );
}

export default function ProjectList({ projects }) {
  if (projects.length === 0) {
    return (
      <div className="empty-state">
        <p>⚠️ No projects match your search criteria.</p>
      </div>
    );
  }

  return (
    <div className="project-grid">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}