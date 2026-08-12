import React, { useState } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import ProjectForm from './components/ProjectForm';
import ProjectList from './components/ProjectList';
import './App.css';

const DEFAULT_PROJECTS = [
  {
    id: 1,
    title: 'Single Page Application with React',
    description: 'Dynamic portfolio engine with live search, dynamic form entry, and reactive UI state.',
    link: 'https://github.com',
    image: 'https://picsum.photos/400/220?random=1',
    category: 'React'
  },
  {
    id: 2,
    title: 'Toy Tales Hooks Explorer',
    description: 'Interactive dashboard using custom React hooks for async data management.',
    link: 'https://github.com',
    image: 'https://picsum.photos/400/220?random=2',
    category: 'JavaScript'
  }
];

export default function App() {
  const [projects, setProjects] = useState(DEFAULT_PROJECTS);
  const [searchTerm, setSearchTerm] = useState('');

  const handleAddProject = (newProject) => {
    setProjects((prev) => [newProject, ...prev]);
  };

  const filteredProjects = projects.filter((project) => {
    const term = searchTerm.toLowerCase();
    return (
      project.title.toLowerCase().includes(term) ||
      project.description.toLowerCase().includes(term) ||
      (project.category && project.category.toLowerCase().includes(term))
    );
  });

  return (
    <div className="app-root">
      <Header />
      <main className="main-layout">
        <aside className="sidebar">
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          <ProjectForm onAddProject={handleAddProject} />
        </aside>
        <section className="content-area">
          <div className="results-header">
            <h2>Projects Catalog ({filteredProjects.length})</h2>
          </div>
          <ProjectList projects={filteredProjects} />
        </section>
      </main>
    </div>
  );
}