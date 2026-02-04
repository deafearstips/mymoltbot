import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTask } from '../../contexts/TaskContext';
import './TaskForm.css';

const TaskForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, createTask, updateTask } = useTask();
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'MEDIUM',
    status: 'TODO',
    dueDate: '',
    category: 'GENERAL'
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // If editing, populate form with existing task data
  useEffect(() => {
    if (id) {
      const task = tasks.find(t => t._id === id);
      if (task) {
        setFormData({
          title: task.title || '',
          description: task.description || '',
          priority: task.priority || 'MEDIUM',
          status: task.status || 'TODO',
          dueDate: task.dueDate ? new Date(task.dueDate).toISOString().slice(0, 16) : '',
          category: task.category || 'GENERAL'
        });
      }
    }
  }, [id, tasks]);

  const onChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (id) {
      // Update existing task
      const result = await updateTask(id, formData);
      if (result.success) {
        navigate('/tasks');
      } else {
        setError(result.error);
      }
    } else {
      // Create new task
      const result = await createTask(formData);
      if (result.success) {
        navigate('/tasks');
      } else {
        setError(result.error);
      }
    }

    setLoading(false);
  };

  const onCancel = () => {
    navigate('/tasks');
  };

  const { title, description, priority, status, dueDate, category } = formData;

  return (
    <div className="container">
      <h1>{id ? 'Edit Task' : 'Create New Task'}</h1>
      
      {error && <div className="alert alert-error">{error}</div>}
      
      <div className="card">
        <form onSubmit={onSubmit}>
          <div className="form-group">
            <label htmlFor="title" className="form-label">Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              className="form-input"
              value={title}
              onChange={onChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="description" className="form-label">Description</label>
            <textarea
              id="description"
              name="description"
              className="form-input"
              rows="4"
              value={description}
              onChange={onChange}
            ></textarea>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="priority" className="form-label">Priority</label>
              <select
                id="priority"
                name="priority"
                className="form-select"
                value={priority}
                onChange={onChange}
              >
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
              </select>
            </div>
            
            <div className="form-group">
              <label htmlFor="status" className="form-label">Status</label>
              <select
                id="status"
                name="status"
                className="form-select"
                value={status}
                onChange={onChange}
              >
                <option value="TODO">To Do</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="DONE">Done</option>
              </select>
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="dueDate" className="form-label">Due Date</label>
              <input
                type="datetime-local"
                id="dueDate"
                name="dueDate"
                className="form-input"
                value={dueDate}
                onChange={onChange}
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="category" className="form-label">Category</label>
              <select
                id="category"
                name="category"
                className="form-select"
                value={category}
                onChange={onChange}
              >
                <option value="GENERAL">General</option>
                <option value="WORK">Work</option>
                <option value="PERSONAL">Personal</option>
                <option value="MEETING">Meeting</option>
                <option value="SHOPPING">Shopping</option>
                <option value="HEALTH">Health</option>
              </select>
            </div>
          </div>
          
          <div className="form-actions">
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? <span className="spinner"></span> : (id ? 'Update Task' : 'Create Task')}
            </button>
            <button 
              type="button" 
              className="btn btn-outline"
              onClick={onCancel}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;