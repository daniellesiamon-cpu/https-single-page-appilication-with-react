import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 2rem', background: '#0f172a', color: '#fff' }}>
      <h2>Developer Portfolio</h2>
      <div>
        <Link to="/" style={{ color: '#fff', marginRight: '1rem', textDecoration: 'none' }}>Projects</Link>
        <Link to="/add-project" style={{ color: '#fff', textDecoration: 'none', background: '#2563eb', padding: '0.5rem 1rem', borderRadius: '5px' }}>Add Project</Link>
      </div>
    </nav>
  );
};

export default Navbar;