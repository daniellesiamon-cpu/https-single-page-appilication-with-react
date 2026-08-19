import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddProject = ({ onAddProject }) => {
  const [title, setTitle] = useState('');
  const [techStack, setTechStack] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const newProject = {
      id: Date.now(),
      title,
      techStack,
      description,
      image: image || 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600'
    };
    onAddProject(newProject);
    navigate('/');
  };

  return (
    <div style={{ maxWidth: '500px', margin: '2rem auto', color: '#fff', padding: '1rem' }}>
      <h2>Add New Showcase Project</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input 
          type="text" 
          placeholder="Project Title (e.g. Smart Dashboard)" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          required 
          style={{ padding: '0.8rem', borderRadius: '4px' }}
        />
        <input 
          type="text" 
          placeholder="Tech Stack (e.g. React, Node.js, CSS)" 
          value={techStack} 
          onChange={(e) => setTechStack(e.target.value)} 
          required 
          style={{ padding: '0.8rem', borderRadius: '4px' }}
        />
        <textarea 
          placeholder="Project Description" 
          value={description} 
          onChange={(e) => setDescription(e.target.value)} 
          required 
          style={{ padding: '0.8rem', borderRadius: '4px', height: '100px' }}
        />
        <input 
          type="text" 
          placeholder="Image URL (Optional)" 
          value={image} 
          onChange={(e) => setImage(e.target.value)} 
          style={{ padding: '0.8rem', borderRadius: '4px' }}
        />
        <button type="submit" style={{ padding: '0.8rem', background: '#10b981', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Save Project
        </button>
      </form>
    </div>
  );
};

export default AddProject;