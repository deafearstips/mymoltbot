import React, { useEffect } from 'react';
import { useTask } from '../../contexts/TaskContext';
import { useNavigate } from 'react-router-dom';
import TaskItem from './TaskItem';
import './TaskList.css';

const TaskList = () => {
  const { tasks, loading, error, getTasks } = useTask();
  const navigate = useNavigate();

  useEffect(() => {
    getTasks();
  }, []);

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading tasks...</div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="d-flex justify-between align-center mb-2">
        <h1>My Tasks</h1>
        <button 
          className="btn btn-primary"
          onClick={() => navigate('/tasks/new')}
        >
          Add New Task
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {tasks.length === 0 ? (
        <div className="empty-state">
          <h3>No tasks yet</h3>
          <p>Get started by creating your first task!</p>
          <button 
            className="btn btn-primary"
            onClick={() => navigate('/tasks/new')}
          >
            Create Task
          </button>
        </div>
      ) : (
        <div>
          <div className="task-filters">
            <button className="btn btn-outline active">All</button>
            <button className="btn btn-outline">To Do</button>
            <button className="btn btn-outline">In Progress</button>
            <button className="btn btn-outline">Completed</button>
          </div>
          
          <div className="tasks-grid">
            {tasks.map(task => (
              <TaskItem key={task._id} task={task} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskList;