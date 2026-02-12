import React from 'react';
import { useEffect, useState } from 'react';
import API from '../services/api';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [title, setTitle] = useState('');

  const loadProjects = async () => {
    try {
      const res = await API.get('/projects');
      setProjects(res.data);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to load projects");
    }
  };

  useEffect(() => { loadProjects(); }, []);

  const createProject = async () => {
    if (!title) return alert("Please enter project title ⚠");

    try {
      await API.post('/projects', { title });
      setTitle('');
      loadProjects();
    } catch (err) {
      alert(err.response?.data?.message || "Create failed");
    }
  };

  const deleteProject = async (id) => {
    try {
      await API.delete(`/projects/${id}`);
      loadProjects();
    } catch (err) {
      alert("Delete failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="page">
        <h2>📁 Projects</h2>

        {/* Input Card */}
        <div className="input-group">
          <input
            className="input"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="New Project Title"
          />
          <button className="btn" onClick={createProject}>
            Add Project
          </button>
        </div>

        {/* Projects Grid */}
        <div className="grid">
          {projects.map(p => (
            <div key={p._id} className="card">
              <h3>{p.title}</h3>
              <p>{p.description || "No description provided"}</p>

              <div style={{ display: 'flex', gap: 10, marginTop: 15 }}>
                <Link to={`/tasks/${p._id}`}>
                  <button className="btn">
                    View Tasks
                  </button>
                </Link>

                <button
                  className="btn btn-danger"
                  onClick={() => deleteProject(p._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
