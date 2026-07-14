import { useEffect, useState } from 'react';
import api from '../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState({ total: 0, open: 0, inProgress: 0, done: 0 });

  useEffect(() => {
    const load = async () => {
      const response = await api.get('/tasks');
      const tasks = response.data;
      const total = tasks.length;
      const open = tasks.filter((task: any) => task.status === 'todo').length;
      const inProgress = tasks.filter((task: any) => task.status === 'in-progress').length;
      const done = tasks.filter((task: any) => task.status === 'done').length;
      setStats({ total, open, inProgress, done });
    };
    load();
  }, []);

  return (
    <div className="page-shell">
      <header className="page-header">
        <h1>Dashboard</h1>
      </header>
      <div className="stats-grid">
        <div className="stat-card">
          <h2>{stats.total}</h2>
          <p>Total tasks</p>
        </div>
        <div className="stat-card">
          <h2>{stats.open}</h2>
          <p>To do</p>
        </div>
        <div className="stat-card">
          <h2>{stats.inProgress}</h2>
          <p>In progress</p>
        </div>
        <div className="stat-card">
          <h2>{stats.done}</h2>
          <p>Done</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
