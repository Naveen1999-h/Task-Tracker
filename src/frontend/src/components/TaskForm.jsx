cat << 'EOF' > src/components/TaskForm.jsx
import React, { useState } from 'react';
import api from '../api/api';

export default function TaskForm({ onAdded }) {
  const [form, setForm] = useState({ title: '', description: '' });
  const submit = async (e) => {
    e.preventDefault();
    await api.post('/tasks', form);
    setForm({ title: '', description: '' });
    onAdded();
  };
  return (
    <form onSubmit={submit}>
      <h3>Add Task</h3>
      <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Task title" required />
      <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Description" />
      <button>Add</button>
    </form>
  );
}

