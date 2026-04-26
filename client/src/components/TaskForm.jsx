import { useState } from 'react';

export default function TaskForm({ onAddTask, isSubmitting }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [localLoading, setLocalLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    setLocalLoading(true);
    try {
      await onAddTask(title, description);
      setTitle('');
      setDescription('');
    } finally {
      setLocalLoading(false);
    }
  };

  const isLoading = localLoading || isSubmitting;

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={isLoading}
        className="form-input"
      />
      <input
        type="text"
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        disabled={isLoading}
        className="form-input"
      />
      <button type="submit" disabled={isLoading} className="form-button">
        {isLoading ? 'Adding...' : 'Add Task'}
      </button>
    </form>
  );
}
