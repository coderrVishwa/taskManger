import React, { useEffect, useState } from 'react';
import API from '../services/api';
import Navbar from '../components/Navbar';

export default function Dashboard() {
  const [projects, setProjects] = useState([]);

  useEffect(() => { loadProjects(); }, []);

  const loadProjects = async () => {
    const res = await API.get('/projects');
    setProjects(res.data);
  };

  return (
    <>
      <Navbar />

      <div className="page">
        <h2>Dashboard</h2>

        <div className="stats">
          <div className="stat-card">
            <h2>{projects.length}</h2>
            <p>Total Projects</p>
          </div>

          
        </div>

        <h3>Recent Projects</h3>

        <div className="grid">
          {projects.map(p => (
            <div key={p._id} className="card">
              <h4>{p.title}</h4>
              <p>{p.description || "No description"}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
