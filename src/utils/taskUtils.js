// Task utility functions for advanced task management

export const TASK_PRIORITIES = {
  LOW: { value: 'low', label: 'Low', color: '#6c757d', icon: '' },
  MEDIUM: { value: 'medium', label: 'Medium', color: '#ffc107', icon: '' },
  HIGH: { value: 'high', label: 'High', color: '#fd7e14', icon: '' },
  URGENT: { value: 'urgent', label: 'Urgent', color: '#dc3545', icon: '' }
};

export const TASK_CATEGORIES = {
  WORK: { value: 'work', label: 'Work', color: '#007bff', icon: '' },
  PERSONAL: { value: 'personal', label: 'Personal', color: '#28a745', icon: '' },
  HEALTH: { value: 'health', label: 'Health', color: '#17a2b8', icon: '' },
  SHOPPING: { value: 'shopping', label: 'Shopping', color: '#6f42c1', icon: '' },
  LEARNING: { value: 'learning', label: 'Learning', color: '#20c997', icon: '' },
  FINANCE: { value: 'finance', label: 'Finance', color: '#fd7e14', icon: '' }
};

export const SORT_OPTIONS = {
  CREATED_DATE: { value: 'created', label: 'Created Date' },
  DUE_DATE: { value: 'due', label: 'Due Date' },
  PRIORITY: { value: 'priority', label: 'Priority' },
  CATEGORY: { value: 'category', label: 'Category' },
  ALPHABETICAL: { value: 'alphabetical', label: 'Alphabetical' },
  COMPLETION_STATUS: { value: 'status', label: 'Completion Status' }
};

export const FILTER_OPTIONS = {
  ALL: { value: 'all', label: 'All Tasks' },
  COMPLETED: { value: 'completed', label: 'Completed' },
  PENDING: { value: 'pending', label: 'Pending' },
  OVERDUE: { value: 'overdue', label: 'Overdue' },
  TODAY: { value: 'today', label: 'Due Today' },
  THIS_WEEK: { value: 'week', label: 'This Week' }
};

// Create a new task with all properties
export const createTask = (text, options = {}) => {
  const now = new Date();
  return {
    id: Date.now() + Math.random(), // More unique ID
    text: text.trim(),
    completed: false,
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
    priority: options.priority || TASK_PRIORITIES.MEDIUM.value,
    category: options.category || TASK_CATEGORIES.PERSONAL.value,
    dueDate: options.dueDate || null,
    notes: options.notes || '',
    tags: options.tags || [],
    estimatedTime: options.estimatedTime || null,
    completedAt: null
  };
};

// Sort tasks based on criteria
export const sortTasks = (tasks, sortBy, ascending = true) => {
  const sorted = [...tasks].sort((a, b) => {
    let comparison = 0;
    
    switch (sortBy) {
      case SORT_OPTIONS.CREATED_DATE.value:
        comparison = new Date(a.createdAt) - new Date(b.createdAt);
        break;
      case SORT_OPTIONS.DUE_DATE.value: {
        const aDue = a.dueDate ? new Date(a.dueDate) : new Date('9999-12-31');
        const bDue = b.dueDate ? new Date(b.dueDate) : new Date('9999-12-31');
        comparison = aDue - bDue;
        break;
      }
      case SORT_OPTIONS.PRIORITY.value: {
        const priorityOrder = { urgent: 4, high: 3, medium: 2, low: 1 };
        comparison = priorityOrder[b.priority] - priorityOrder[a.priority];
        break;
      }
      case SORT_OPTIONS.CATEGORY.value:
        comparison = a.category.localeCompare(b.category);
        break;
      case SORT_OPTIONS.ALPHABETICAL.value:
        comparison = a.text.localeCompare(b.text);
        break;
      case SORT_OPTIONS.COMPLETION_STATUS.value:
        comparison = a.completed - b.completed;
        break;
      default:
        return 0;
    }
    
    return ascending ? comparison : -comparison;
  });
  
  return sorted;
};

// Filter tasks based on criteria
export const filterTasks = (tasks, filterBy, searchQuery = '') => {
  let filtered = [...tasks];
  
  // Apply search filter
  if (searchQuery.trim()) {
    const query = searchQuery.toLowerCase();
    filtered = filtered.filter(task => 
      task.text.toLowerCase().includes(query) ||
      task.notes.toLowerCase().includes(query) ||
      task.tags.some(tag => tag.toLowerCase().includes(query))
    );
  }
  
  // Apply status filter
  switch (filterBy) {
    case FILTER_OPTIONS.COMPLETED.value:
      filtered = filtered.filter(task => task.completed);
      break;
    case FILTER_OPTIONS.PENDING.value:
      filtered = filtered.filter(task => !task.completed);
      break;
    case FILTER_OPTIONS.OVERDUE.value:
      filtered = filtered.filter(task => {
        if (!task.dueDate || task.completed) return false;
        return new Date(task.dueDate) < new Date();
      });
      break;
    case FILTER_OPTIONS.TODAY.value: {
      const today = new Date().toDateString();
      filtered = filtered.filter(task => {
        if (!task.dueDate) return false;
        return new Date(task.dueDate).toDateString() === today;
      });
      break;
    }
    case FILTER_OPTIONS.THIS_WEEK.value: {
      const weekStart = new Date();
      weekStart.setDate(weekStart.getDate() - weekStart.getDay());
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekEnd.getDate() + 6);
      filtered = filtered.filter(task => {
        if (!task.dueDate) return false;
        const dueDate = new Date(task.dueDate);
        return dueDate >= weekStart && dueDate <= weekEnd;
      });
      break;
    }
    default:
      // ALL - no additional filtering
      break;
  }
  
  return filtered;
};

// Get task statistics
export const getTaskStats = (tasks) => {
  const total = tasks.length;
  const completed = tasks.filter(task => task.completed).length;
  const pending = total - completed;
  const overdue = tasks.filter(task => {
    if (!task.dueDate || task.completed) return false;
    return new Date(task.dueDate) < new Date();
  }).length;
  
  const byPriority = Object.values(TASK_PRIORITIES).reduce((acc, priority) => {
    acc[priority.value] = tasks.filter(task => task.priority === priority.value).length;
    return acc;
  }, {});
  
  const byCategory = Object.values(TASK_CATEGORIES).reduce((acc, category) => {
    acc[category.value] = tasks.filter(task => task.category === category.value).length;
    return acc;
  }, {});
  
  return {
    total,
    completed,
    pending,
    overdue,
    completionRate: total > 0 ? Math.round((completed / total) * 100) : 0,
    byPriority,
    byCategory
  };
};

// Format date for display
export const formatDate = (dateString, options = {}) => {
  if (!dateString) return '';
  
  const date = new Date(dateString);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  
  const taskDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  
  if (taskDate.getTime() === today.getTime()) {
    return 'Today';
  } else if (taskDate.getTime() === tomorrow.getTime()) {
    return 'Tomorrow';
  } else if (taskDate.getTime() === yesterday.getTime()) {
    return 'Yesterday';
  } else if (taskDate < today) {
    const diffDays = Math.ceil((today - taskDate) / (1000 * 60 * 60 * 24));
    return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  } else {
    return date.toLocaleDateString(options.locale || 'en-US', {
      month: 'short',
      day: 'numeric',
      year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
    });
  }
};

// Check if task is overdue
export const isOverdue = (task) => {
  if (!task.dueDate || task.completed) return false;
  return new Date(task.dueDate) < new Date();
};

// Generate unique ID
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};