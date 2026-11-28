import { apiRequest } from './apiClient';

export const getAllTaskStatuses = () => apiRequest('/SPMTaskStatus');
export const getAllTaskPriorities = () => apiRequest('/SPMTaskPriority');

export const getAllTasks = () => apiRequest('/SPMTask');
export const getTaskById = (id) => apiRequest(`/SPMTask/${id}`);
export const createTask = (data) => apiRequest('/SPMTask', { method: 'POST', body: JSON.stringify(data) });
export const updateTask = (id, data) => apiRequest(`/SPMTask/${id}`, { method: 'PUT', body: JSON.stringify(data) });
export const deleteTask = (id) => apiRequest(`/SPMTask/${id}`, { method: 'DELETE' });
