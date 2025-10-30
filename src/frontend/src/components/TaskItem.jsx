cat << 'EOF' > src/components/TaskList.jsx
import React from 'react';
export default function TaskList({ tasks }) {
  return (
    <div>
      <h3>Tasks</h3>
      {tasks.map(t => (
        <div key={t.id}>
          <strong>{t.title}</strong>
          <p>{t.description}</p>
        </div>
      ))}
    </div>
  );
}