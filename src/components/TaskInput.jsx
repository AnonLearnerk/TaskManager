import { useState } from 'react';
import { TASK_PRIORITIES, TASK_CATEGORIES } from '../utils/taskUtils';

function TaskInput({ onAddTask }) {
  const [taskText, setTaskText] = useState('');
  const [priority, setPriority] = useState(TASK_PRIORITIES.MEDIUM.value);
  const [category, setCategory] = useState(TASK_CATEGORIES.PERSONAL.value);
  const [dueDate, setDueDate] = useState('');
  const [notes, setNotes] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (taskText.trim()) {
      const taskOptions = {
        priority,
        category,
        dueDate: dueDate || null,
        notes: notes.trim() || null
      };
      
      onAddTask(taskText.trim(), taskOptions);
      
      // Reset form
      setTaskText('');
      setPriority(TASK_PRIORITIES.MEDIUM.value);
      setCategory(TASK_CATEGORIES.PERSONAL.value);
      setDueDate('');
      setNotes('');
      setShowAdvanced(false);
    }
  };

  const getMinDate = () => {
    return new Date().toISOString().split('T')[0];
  };

  return (
    <form onSubmit={handleSubmit} className="advanced-task-input">
      <div className="input-section">
        <div className="main-input-group">
          <input
            type="text"
            value={taskText}
            onChange={(e) => setTaskText(e.target.value)}
            placeholder="What needs to be done? (Press Enter to add)"
            className="task-input"
            autoFocus
            required
          />
          <button type="submit" className="add-button" disabled={!taskText.trim()}>
            <span className="button-icon">+</span>
            Add Task
          </button>
        </div>
        
        <button
          type="button"
          className="toggle-advanced"
          onClick={() => setShowAdvanced(!showAdvanced)}
        >
          <span className="button-icon">{showAdvanced ? '−' : '+'}</span>
          {showAdvanced ? 'Less Options' : 'More Options'}
        </button>
      </div>

      {showAdvanced && (
        <div className="advanced-options">
          <div className="options-grid">
            <div className="option-group">
              <label htmlFor="priority">Priority</label>
              <select
                id="priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="option-select"
              >
                {Object.values(TASK_PRIORITIES).map(p => (
                  <option key={p.value} value={p.value}>
                    {p.icon} {p.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="option-group">
              <label htmlFor="category">Category</label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="option-select"
              >
                {Object.values(TASK_CATEGORIES).map(c => (
                  <option key={c.value} value={c.value}>
                    {c.icon} {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="option-group">
              <label htmlFor="dueDate">Due Date</label>
              <input
                type="date"
                id="dueDate"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                min={getMinDate()}
                className="option-input"
              />
            </div>
          </div>

          <div className="option-group full-width">
            <label htmlFor="notes">Notes (Optional)</label>
            <textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add any additional notes or details..."
              className="notes-textarea"
              rows="2"
            />
          </div>
        </div>
      )}
    </form>
  );
}

export default TaskInput;