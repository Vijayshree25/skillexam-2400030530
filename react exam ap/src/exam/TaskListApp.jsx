import React, { useState } from 'react';
import './TaskListApp.css';

export default function TaskListApp() {
  const [taskText, setTaskText] = useState('');
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    const trimmed = taskText.trim();
    if (!trimmed) {
      alert('Task cannot be empty!');
      return;
    }
    setTasks([...tasks, { id: Date.now(), text: trimmed }]);
    setTaskText('');
  };

  return (
    <div className="task-app-card">
      <h2> Task List App</h2>
      <div className="input-section">
        <input
          type="text"
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
          placeholder="Enter a new task..."
        />
        <button onClick={addTask}>Add Task</button>
      </div>

      <ul>
        {tasks.length === 0 ? (
          <li className="empty">No tasks yet</li>
        ) : (
          tasks.map((t) => (
            <li key={t.id}>
              {t.text}
              <button
                className="delete"
                onClick={() => setTasks(tasks.filter((x) => x.id !== t.id))}
              >
                ×
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
