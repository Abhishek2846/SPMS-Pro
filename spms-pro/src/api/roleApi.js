import { apiRequest } from './apiClient';

export const getAllRoles = () => apiRequest('/SPMRole');
export const getRoleById = (id) => apiRequest(`/SPMRole/${id}`);
export const createRole = (data) => apiRequest('/SPMRole', { method: 'POST', body: JSON.stringify(data) });
export const updateRole = (id, data) => apiRequest(`/SPMRole/${id}`, { method: 'PUT', body: JSON.stringify(data) });
export const deleteRole = (id) => apiRequest(`/SPMRole/${id}`, { method: 'DELETE' });

export const getAllUserRoles = () => apiRequest('/SPMUserRole');
export const getUserRoleById = (id) => apiRequest(`/SPMUserRole/${id}`);
export const createUserRole = (data) => apiRequest('/SPMUserRole', { method: 'POST', body: JSON.stringify(data) });
export const updateUserRole = (id, data) => apiRequest(`/SPMUserRole/${id}`, { method: 'PUT', body: JSON.stringify(data) });
export const deleteUserRole = (id) => apiRequest(`/SPMUserRole/${id}`, { method: 'DELETE' });
