import { useState } from 'react';
import TaskItem from './TaskItem';

function TaskList({ 
  tasks, 
  onToggleComplete, 
  onDelete, 
  onUpdate,
  searchQuery,
  filterBy 
}) {
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'compact'

  if (tasks.length === 0) {
    const getEmptyMessage = () => {
      if (searchQuery) {
        return `No tasks found matching "${searchQuery}"`;
      }
      switch (filterBy) {
        case 'completed':
          return 'No completed tasks yet.';
        case 'pending':
          return 'No pending tasks. Great job!';
        case 'overdue':
          return 'No overdue tasks. You\'re on top of things!';
        case 'today':
          return 'No tasks due today.';
        case 'week':
          return 'No tasks due this week.';
        default:
          return 'No tasks yet. Add one above to get started!';
      }
    };

    return (
      <div className="empty-state">
        <div className="empty-icon">✎</div>
        <p>{getEmptyMessage()}</p>
        {searchQuery && (
          <button 
            onClick={() => window.location.reload()} 
            className="clear-filters-button"
          >
            Clear filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="advanced-task-list">
      <div className="task-list-header">
        <div className="view-controls">
          <button
            className={`view-button ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
            title="List view"
          >
            ☰
          </button>
          <button
            className={`view-button ${viewMode === 'compact' ? 'active' : ''}`}
            onClick={() => setViewMode('compact')}
            title="Compact view"
          >
            ⊞
          </button>
        </div>
        
        <div className="list-info">
          Showing {tasks.length} task{tasks.length !== 1 ? 's' : ''}
        </div>
      </div>

      <div className={`task-list ${viewMode}`}>
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggleComplete={onToggleComplete}
            onDelete={onDelete}
            onUpdate={onUpdate}
            viewMode={viewMode}
          />
        ))}
      </div>
    </div>
  );
}

export default TaskList;