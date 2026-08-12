import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import ProjectForm from './components/ProjectForm';
import ProjectList from './components/ProjectList';
import './App.css';

function App() {
  const [projects, setProjects] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProject, setSelectedProject] = useState(null); // Client-side detailed view state

  // 1. DATA FETCHING: Simulated API Fetch on initial load
  useEffect(() => {
    // Standard mock fetch implementation for Canvas requirements
    const fetchProjects = async () => {
      try {
        const mockData = [
          {
            id: 1,
            title: "E-Commerce SPA App",
            description: "A fully responsive React single page application with modern UI.",
            category: "React / Frontend"
          },
          {
            id: 2,
            title: "Portfolio Showcase",
            description: "Personal agency showcase website with dynamic filtering.",
            category: "Design / Development"
          }
        ];
        setProjects(mockData);
      } catch (error) {
        console.error("Error fetching projects:", error);
      }
    };

    fetchProjects();
  }, []);

  // 2. FORM & EVENT HANDLING: Add new project
  const handleAddProject = (newProject) => {
    const createdProject = {
      ...newProject,
      id: Date.now()
    };
    setProjects((prevProjects) => [createdProject, ...prevProjects]);
  };

  // 3. FILTERING: Real-time search
  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <Header />
      
      <main className="content">
        {selectedProject ? (
          /* CLIENT-SIDE ROUTING VIEW: Detailed View */
          <div className="project-detail-view">
            <button className="back-btn" onClick={() => setSelectedProject(null)}>
              ← Back to All Projects
            </button>
            <h2>{selectedProject.title}</h2>
            <span className="category-badge">{selectedProject.category}</span>
            <p className="detail-description">{selectedProject.description}</p>
          </div>
        ) : (
          /* MAIN LANDING PAGE VIEW */
          <>
            <ProjectForm onAddProject={handleAddProject} />
            <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            <ProjectList 
              projects={filteredProjects} 
              onSelectProject={(project) => setSelectedProject(project)} 
            />
          </>
        )}
      </main>
    </div>
  );
}

export default App;