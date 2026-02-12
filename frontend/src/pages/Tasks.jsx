import React from 'react';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../services/api';
import Navbar from '../components/Navbar';

export default function Tasks() {
  const { projectId } = useParams();
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');

  const loadTasks = async () => {
    try {
      const res = await API.get(`/tasks/project/${projectId}`);
      setTasks(res.data);
    } catch {
      alert("Failed to load tasks ❌");
    }
  };

  useEffect(() => { loadTasks(); }, []);

  const createTask = async () => {
    if (!title) return alert("Please enter task title ⚠");

    try {
      await API.post('/tasks', { title, project: projectId });
      setTitle('');
      loadTasks();
    } catch {
      alert("Create task failed ❌");
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/tasks/${id}`, { status });
      loadTasks();
    } catch {
      alert("Status update failed ❌");
    }
  };

  return (
    <>
      <Navbar />

      <div className="page">
        <h2>✅ Tasks</h2>

        {/* Input Card */}
        <div className="input-group">
          <input
            className="input"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="New Task Title"
          />

          <button className="btn" onClick={createTask}>
            Add Task
          </button>
        </div>

        {/* Tasks Grid */}
        <div className="grid">
          {tasks.map(t => (
            <div key={t._id} className="card">
              <h3>{t.title}</h3>

              <p><strong>Status:</strong> {t.status}</p>
              <p><strong>Priority:</strong> {t.priority}</p>
              <p><strong>Due Date:</strong> {t.dueDate ? new Date(t.dueDate).toLocaleDateString() : "Not set"}</p>

              <div style={{ display: 'flex', gap: 10, marginTop: 15 }}>
                <button
                  className="btn"
                  onClick={() => updateStatus(t._id, 'In Progress')}
                >
                  In Progress
                </button>

                <button
                  className="btn"
                  onClick={() => updateStatus(t._id, 'Done')}
                >
                  Done
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
