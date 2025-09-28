import { getTaskStats } from '../utils/taskUtils';

function TaskStats({ tasks }) {
  const stats = getTaskStats(tasks);

  if (stats.total === 0) {
    return null;
  }

  return (
    <div className="task-stats">
      <h3>Statistics</h3>
      
      <div className="stats-grid">
        <div className="stat-card primary">
          <div className="stat-number">{stats.total}</div>
          <div className="stat-label">Total Tasks</div>
        </div>

        <div className="stat-card success">
          <div className="stat-number">{stats.completed}</div>
          <div className="stat-label">Completed</div>
        </div>

        <div className="stat-card warning">
          <div className="stat-number">{stats.pending}</div>
          <div className="stat-label">Pending</div>
        </div>

        <div className="stat-card danger">
          <div className="stat-number">{stats.overdue}</div>
          <div className="stat-label">Overdue</div>
        </div>
      </div>

      <div className="progress-section">
        <div className="progress-header">
          <span>Completion Rate</span>
          <span className="progress-percentage">{stats.completionRate}%</span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${stats.completionRate}%` }}
          />
        </div>
      </div>

      <div className="breakdown-grid">
        <div className="breakdown-section">
          <h4>By Priority</h4>
          <div className="breakdown-list">
            {Object.entries(stats.byPriority).map(([priority, count]) => (
              <div key={priority} className="breakdown-item">
                <span className="breakdown-label">{priority}</span>
                <span className="breakdown-count">{count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="breakdown-section">
          <h4>By Category</h4>
          <div className="breakdown-list">
            {Object.entries(stats.byCategory).map(([category, count]) => (
              <div key={category} className="breakdown-item">
                <span className="breakdown-label">{category}</span>
                <span className="breakdown-count">{count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TaskStats;