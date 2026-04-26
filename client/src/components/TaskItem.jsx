import { useState } from 'react';

export default function TaskItem({ task, onDelete }) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirm('Delete this task?')) return;

    setIsDeleting(true);
    try {
      await onDelete(task.id);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="task-item">
      <div className="task-content">
        <h3 className="task-title">{task.title}</h3>
        {task.description && <p className="task-description">{task.description}</p>}
        <span className="task-date">{new Date(task.createdAt).toLocaleDateString()}</span>
      </div>
      <button 
        onClick={handleDelete} 
        disabled={isDeleting}
        className="delete-button"
      >
        {isDeleting ? 'Deleting...' : 'Delete'}
      </button>
    </div>
  );
}
