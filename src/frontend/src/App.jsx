import React, { useEffect, useState } from 'react';
import api from './api/api';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Insights from './components/Insights';
import './styles/app.css'; // optional for styling

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [reload, setReload] = useState(0);

  // Fetch all tasks when component loads or reload changes
  useEffect(() => {
    api.get('/tasks')
      .then(res => setTasks(res.data))
      .catch(err => console.error('Error fetching tasks:', err));
  }, [reload]);

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', background: '#fff', padding: '20px', borderRadius: '10px' }}>
      <h1 style={{ textAlign: 'center', color: '#2c3e50' }}>📝 Task Tracker</h1>

      {/* Form to add new tasks */}
      <TaskForm onAdded={() => setReload(n => n + 1)} />

      {/* List of tasks */}
      <TaskList tasks={tasks} />

      {/* AI-style insights section */}
      <Insights reload={reload} />

      <p style={{ textAlign: 'center', color: '#999', marginTop: '20px' }}>
  
      </p>
    </div>
  );
}