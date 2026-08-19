import React from 'react';

const ProjectCard = ({ project, onDelete }) => {
  return (
    <div style={{ border: '1px solid #334155', borderRadius: '8px', padding: '1rem', background: '#1e293b', color: '#fff' }}>
      <img src={project.image} alt={project.title} style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '6px' }} />
      <h3 style={{ marginTop: '0.8rem' }}>{project.title}</h3>
      <span style={{ display: 'inline-block', background: '#0284c7', padding: '0.2rem 0.6rem', borderRadius: '12px', fontSize: '0.85rem', margin: '0.5rem 0' }}>
        {project.techStack}
      </span>
      <p style={{ fontSize: '0.9rem', color: '#94a3b8' }}>{project.description}</p>
      {onDelete && (
        <button onClick={() => onDelete(project.id)} style={{ marginTop: '1rem', background: '#ef4444', color: '#fff', border: 'none', padding: '0.4rem 0.8rem', borderRadius: '4px', cursor: 'pointer' }}>
          Delete
        </button>
      )}
    </div>
  );
};

export default ProjectCard;