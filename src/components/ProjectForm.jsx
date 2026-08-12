import React, { useState } from 'react';

export default function ProjectForm({ onAddProject }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    link: '',
    image: '',
    category: 'React'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.description.trim()) return;

    const newProject = {
      ...formData,
      id: Date.now(),
      image: formData.image.trim() || 'https://picsum.photos/400/220?random=' + Math.floor(Math.random() * 1000)
    };

    onAddProject(newProject);

    setFormData({
      title: '',
      description: '',
      link: '',
      image: '',
      category: 'React'
    });
  };

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <h3>➕ Add New Project</h3>
      <div className="form-group">
        <label>Project Title *</label>
        <input
          type="text"
          name="title"
          placeholder="e.g. Weather Dashboard"
          value={formData.title}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <label>Description *</label>
        <textarea
          name="description"
          rows="3"
          placeholder="Brief summary..."
          value={formData.description}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group-row">
        <div className="form-group">
          <label>Category</label>
          <select name="category" value={formData.category} onChange={handleChange}>
            <option value="React">React</option>
            <option value="JavaScript">JavaScript</option>
            <option value="Full Stack">Full Stack</option>
            <option value="UI/UX">UI/UX</option>
          </select>
        </div>
        <div className="form-group">
          <label>Repository / Live URL</label>
          <input
            type="url"
            name="link"
            placeholder="https://github.com/..."
            value={formData.link}
            onChange={handleChange}
          />
        </div>
      </div>
      <div className="form-group">
        <label>Image URL (Optional)</label>
        <input
          type="url"
          name="image"
          placeholder="https://example.com/image.png"
          value={formData.image}
          onChange={handleChange}
        />
      </div>
      <button type="submit" className="submit-btn">Publish Project</button>
    </form>
  );
}