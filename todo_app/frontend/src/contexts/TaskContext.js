import React, { createContext, useContext, useReducer } from 'react';
import axios from 'axios';

const TaskContext = createContext();

export const useTask = () => {
  return useContext(TaskContext);
};

const taskReducer = (state, action) => {
  switch (action.type) {
    case 'FETCH_TASKS_START':
      return {
        ...state,
        loading: true,
        error: null
      };
    case 'FETCH_TASKS_SUCCESS':
      return {
        ...state,
        loading: false,
        tasks: action.payload
      };
    case 'FETCH_TASKS_ERROR':
      return {
        ...state,
        loading: false,
        error: action.payload
      };
    case 'ADD_TASK':
      return {
        ...state,
        tasks: [...state.tasks, action.payload]
      };
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task._id === action.payload._id ? action.payload : task
        )
      };
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(task => task._id !== action.payload)
      };
    case 'UPDATE_TASK_STATUS':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task._id === action.payload._id ? action.payload : task
        )
      };
    default:
      return state;
  }
};

export const TaskProvider = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, {
    tasks: [],
    loading: false,
    error: null
  });

  // Get all tasks
  const getTasks = async () => {
    dispatch({ type: 'FETCH_TASKS_START' });
    
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('/api/tasks', {
        headers: {
          'x-auth-token': token
        }
      });
      
      dispatch({
        type: 'FETCH_TASKS_SUCCESS',
        payload: res.data
      });
    } catch (err) {
      const errorMsg = err.response?.data?.msg || 'Failed to fetch tasks';
      dispatch({
        type: 'FETCH_TASKS_ERROR',
        payload: errorMsg
      });
    }
  };

  // Create a new task
  const createTask = async (taskData) => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('/api/tasks', taskData, {
        headers: {
          'x-auth-token': token
        }
      });
      
      dispatch({
        type: 'ADD_TASK',
        payload: res.data
      });
      
      return { success: true, data: res.data };
    } catch (err) {
      const errorMsg = err.response?.data?.msg || 'Failed to create task';
      return { success: false, error: errorMsg };
    }
  };

  // Update a task
  const updateTask = async (id, taskData) => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.put(`/api/tasks/${id}`, taskData, {
        headers: {
          'x-auth-token': token
        }
      });
      
      dispatch({
        type: 'UPDATE_TASK',
        payload: res.data
      });
      
      return { success: true, data: res.data };
    } catch (err) {
      const errorMsg = err.response?.data?.msg || 'Failed to update task';
      return { success: false, error: errorMsg };
    }
  };

  // Update task status
  const updateTaskStatus = async (id, status) => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.put(`/api/tasks/${id}/status`, { status }, {
        headers: {
          'x-auth-token': token
        }
      });
      
      dispatch({
        type: 'UPDATE_TASK_STATUS',
        payload: res.data
      });
      
      return { success: true, data: res.data };
    } catch (err) {
      const errorMsg = err.response?.data?.msg || 'Failed to update task status';
      return { success: false, error: errorMsg };
    }
  };

  // Delete a task
  const deleteTask = async (id) => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`/api/tasks/${id}`, {
        headers: {
          'x-auth-token': token
        }
      });
      
      dispatch({
        type: 'DELETE_TASK',
        payload: id
      });
      
      return { success: true };
    } catch (err) {
      const errorMsg = err.response?.data?.msg || 'Failed to delete task';
      return { success: false, error: errorMsg };
    }
  };

  return (
    <TaskContext.Provider
      value={{
        ...state,
        getTasks,
        createTask,
        updateTask,
        updateTaskStatus,
        deleteTask
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};