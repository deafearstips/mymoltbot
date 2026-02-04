import React, { useEffect } from 'react';
import { useTask } from '../../contexts/TaskContext';
import { Link } from 'react-router-dom';
import { FaClipboardList, FaCheckCircle, FaClock, FaExclamationTriangle } from 'react-icons/fa';

const Dashboard = () => {
  const { tasks, loading, error, getTasks } = useTask();

  useEffect(() => {
    getTasks();
  }, []);

  // Calculate task statistics
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.status === 'DONE').length;
  const pendingTasks = tasks.filter(task => task.status === 'TODO').length;
  const inProgressTasks = tasks.filter(task => task.status === 'IN_PROGRESS').length;
  const highPriorityTasks = tasks.filter(task => task.priority === 'HIGH').length;

  // Get upcoming tasks (due today or overdue)
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const upcomingTasks = tasks
    .filter(task => task.dueDate && new Date(task.dueDate) >= today && task.status !== 'DONE')
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 5); // Get only the next 5 upcoming tasks

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Dashboard</h1>
      
      {error && <div className="alert alert-error">{error}</div>}
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <div className="card stat-card bg-blue-50">
          <div className="stat-header">
            <FaClipboardList className="stat-icon text-blue-500" />
            <h3>Total Tasks</h3>
          </div>
          <div className="stat-value">{totalTasks}</div>
        </div>
        
        <div className="card stat-card bg-green-50">
          <div className="stat-header">
            <FaCheckCircle className="stat-icon text-green-500" />
            <h3>Completed</h3>
          </div>
          <div className="stat-value">{completedTasks}</div>
        </div>
        
        <div className="card stat-card bg-yellow-50">
          <div className="stat-header">
            <FaClock className="stat-icon text-yellow-500" />
            <h3>In Progress</h3>
          </div>
          <div className="stat-value">{inProgressTasks}</div>
        </div>
        
        <div className="card stat-card bg-red-50">
          <div className="stat-header">
            <FaExclamationTriangle className="stat-icon text-red-500" />
            <h3>High Priority</h3>
          </div>
          <div className="stat-value">{highPriorityTasks}</div>
        </div>
      </div>
      
      {/* Quick Actions */}
      <div className="card mb-6">
        <h2>Quick Actions</h2>
        <div className="quick-actions d-flex gap-2">
          <Link to="/tasks/new" className="btn btn-primary">Create New Task</Link>
          <Link to="/tasks" className="btn btn-outline">View All Tasks</Link>
          <Link to="/calendar" className="btn btn-outline">View Calendar</Link>
        </div>
      </div>
      
      {/* Upcoming Tasks */}
      <div className="card">
        <div className="d-flex justify-between align-center mb-4">
          <h2>Upcoming Tasks</h2>
          <Link to="/tasks" className="btn btn-outline">View All</Link>
        </div>
        
        {upcomingTasks.length === 0 ? (
          <p>No upcoming tasks. Great job staying ahead!</p>
        ) : (
          <div className="upcoming-tasks-list">
            {upcomingTasks.map(task => (
              <div key={task._id} className={`task-item ${task.priority.toLowerCase()}-priority`}>
                <div className="d-flex justify-between align-center">
                  <div>
                    <h3 className="task-title">{task.title}</h3>
                    {task.description && <p className="task-description">{task.description.substring(0, 100)}...</p>}
                  </div>
                  <span className="due-date-badge">
                    {new Date(task.dueDate).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;