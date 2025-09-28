import { useState } from 'react';
import { formatDate, isOverdue } from '../utils/taskUtils';

function TaskItem({ 
  task, 
  onToggleComplete, 
  onDelete, 
  onUpdate 
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);
  const [showDetails, setShowDetails] = useState(false);

  const overdue = isOverdue(task);

  const handleEdit = () => {
    setIsEditing(true);
    setEditText(task.text);
  };

  const handleSave = () => {
    if (editText.trim() && editText !== task.text) {
      onUpdate(task.id, { text: editText.trim() });
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(task.text);
    setIsEditing(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <div className={`advanced-task-item ${task.completed ? 'completed' : ''} ${overdue ? 'overdue' : ''}`}>
      <div className="task-main-content">
        <div className="task-checkbox-container">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggleComplete(task.id)}
            className="task-checkbox"
            aria-label={`Mark task "${task.text}" as ${task.completed ? 'incomplete' : 'complete'}`}
          />
        </div>

        <div className="task-info">
          <div className="task-header">
            {isEditing ? (
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onBlur={handleSave}
                onKeyDown={handleKeyPress}
                className="edit-input"
                autoFocus
              />
            ) : (
              <div className="task-text-container">
                <span className="task-text">{task.text}</span>
                <div className="task-badges">
                  {overdue && (
                    <span className="overdue-badge" title="Overdue">
                      ◆
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="task-meta">
            {task.dueDate && (
              <span className={`due-date ${overdue ? 'overdue' : ''}`}>
                ◈ {formatDate(task.dueDate)}
              </span>
            )}
            {task.notes && (
              <button
                className="notes-indicator"
                onClick={() => setShowDetails(!showDetails)}
                title="View notes"
              >
                ✎
              </button>
            )}
            <span className="created-date">
              Created {formatDate(task.createdAt)}
            </span>
          </div>

          {showDetails && task.notes && (
            <div className="task-notes">
              <div className="notes-content">
                <strong>Notes:</strong> {task.notes}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="task-actions">
        {!isEditing && (
          <>
            <button
              onClick={handleEdit}
              className="action-button edit-button"
              title="Edit task"
              aria-label={`Edit task "${task.text}"`}
            >
              <span className="action-icon">✏</span>
              <span className="action-text">Edit</span>
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="action-button delete-button"
              title="Delete task"
              aria-label={`Delete task "${task.text}"`}
            >
              <span className="action-icon">✕</span>
              <span className="action-text">Delete</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default TaskItem;