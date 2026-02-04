import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTask } from '../../contexts/TaskContext';
import { FaRegEdit, FaRegTrashAlt, FaRegClock, FaRegCalendarAlt } from 'react-icons/fa';

const TaskItem = ({ task }) => {
  const navigate = useNavigate();
  const { deleteTask, updateTaskStatus } = useTask();
  
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    await updateTaskStatus(task._id, newStatus);
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      await deleteTask(task._id);
    }
  };

  const priorityClass = `${task.priority.toLowerCase()}-priority`;
  const statusClass = task.status === 'DONE' ? 'completed' : '';

  return (
    <div className={`task-item ${priorityClass} ${statusClass}`}>
      <div className="d-flex justify-between align-center">
        <h3 className="task-title">{task.title}</h3>
        <select 
          value={task.status} 
          onChange={handleStatusChange}
          className={`status-select ${task.status.toLowerCase()}`}
        >
          <option value="TODO">To Do</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="DONE">Done</option>
        </select>
      </div>
      
      {task.description && (
        <p className="task-description">{task.description}</p>
      )}
      
      <div className="task-meta">
        <div className="task-details">
          <span className="priority-badge">{task.priority}</span>
          {task.dueDate && (
            <span className="due-date">
              <FaRegCalendarAlt /> {formatDate(task.dueDate)}
            </span>
          )}
          <span className="category">{task.category}</span>
        </div>
        
        <div className="task-actions">
          <button 
            className="btn-icon"
            onClick={() => navigate(`/tasks/edit/${task._id}`)}
            title="Edit task"
          >
            <FaRegEdit />
          </button>
          <button 
            className="btn-icon"
            onClick={handleDelete}
            title="Delete task"
          >
            <FaRegTrashAlt />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;