import { useEffect, useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { getTasks, createTask, deleteTask } from './api';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getTasks();
        setTasks(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message || 'Failed to load tasks');
        setTasks([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const handleAddTask = async (title, description) => {
    try {
      setError(null);
      setSubmitting(true);
      const newTask = await createTask(title, description);
      setTasks(prevTasks => [...prevTasks, newTask]);
    } catch (err) {
      setError(err.message || 'Failed to add task');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      setError(null);
      await deleteTask(id);
      setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
    } catch (err) {
      setError(err.message || 'Failed to delete task');
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Zora Task Manager</h1>
      </header>

      <main className="app-main">
        {error && <div className="error-banner">{error}</div>}

        <TaskForm onAddTask={handleAddTask} isSubmitting={submitting} />

        {loading ? (
          <div className="loading">Loading tasks...</div>
        ) : (
          <TaskList tasks={tasks} onDeleteTask={handleDeleteTask} />
        )}
      </main>
    </div>
  );
}
