import { useEffect, useState } from 'react';
import api from '../services/api';

const columns = [
  { id: 'todo', title: 'To Do' },
  { id: 'in-progress', title: 'In Progress' },
  { id: 'review', title: 'Review' },
  { id: 'done', title: 'Done' },
];

const KanbanBoard = () => {
  const [tasks, setTasks] = useState<any[]>([]);

  useEffect(() => {
    const loadTasks = async () => {
      const response = await api.get('/tasks');
      setTasks(response.data);
    };
    loadTasks();
  }, []);

  return (
    <div className="page-shell">
      <header className="page-header">
        <h1>Kanban Board</h1>
      </header>
      <div className="kanban-board">
        {columns.map((column) => (
          <div key={column.id} className="kanban-column">
            <h2>{column.title}</h2>
            <div className="kanban-list">
              {tasks
                .filter((task) => task.status === column.id)
                .map((task) => (
                  <div key={task._id} className="kanban-card">
                    <h3>{task.title}</h3>
                    <p>{task.description}</p>
                    <span>{task.priority}</span>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KanbanBoard;
