import TaskItem from './TaskItem';

export default function TaskList({ tasks, onDeleteTask }) {
  if (tasks.length === 0) {
    return <div className="empty-state">No tasks yet. Add one to get started!</div>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onDelete={onDeleteTask} />
      ))}
    </div>
  );
}
