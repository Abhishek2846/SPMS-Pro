import { apiRequest } from './apiClient';

export const getAllProjectMasters = () => apiRequest('/SPMProjectMaster');
export const createProjectMaster = (data) => apiRequest('/SPMProjectMaster', { method: 'POST', body: JSON.stringify(data) });
export const updateProjectMaster = (id, data) => apiRequest(`/SPMProjectMaster/${id}`, { method: 'PUT', body: JSON.stringify(data) });
export const deleteProjectMaster = (id) => apiRequest(`/SPMProjectMaster/${id}`, { method: 'DELETE' });

export const getAllProjectAllocations = () => apiRequest('/SPMProjectAllocation');
export const createProjectAllocation = (data) => apiRequest('/SPMProjectAllocation', { method: 'POST', body: JSON.stringify(data) });
export const updateProjectAllocation = (id, data) => apiRequest(`/SPMProjectAllocation/${id}`, { method: 'PUT', body: JSON.stringify(data) });
export const deleteProjectAllocation = (id) => apiRequest(`/SPMProjectAllocation/${id}`, { method: 'DELETE' });
