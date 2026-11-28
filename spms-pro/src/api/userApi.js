import { apiRequest } from './apiClient';

export const getAllUserTypes = () => apiRequest('/SPMUserType');
export const getUserTypeById = (id) => apiRequest(`/SPMUserType/${id}`);
export const createUserType = (data) => apiRequest('/SPMUserType', { method: 'POST', body: JSON.stringify(data) });
export const updateUserType = (id, data) => apiRequest(`/SPMUserType/${id}`, { method: 'PUT', body: JSON.stringify(data) });
export const deleteUserType = (id) => apiRequest(`/SPMUserType/${id}`, { method: 'DELETE' });

export const getAllUsers = () => apiRequest('/SPMUser');
export const getUserById = (id) => apiRequest(`/SPMUser/${id}`);
export const createUser = (data) => apiRequest('/SPMUser', { method: 'POST', body: JSON.stringify(data) });
export const updateUser = (id, data) => apiRequest(`/SPMUser/${id}`, { method: 'PUT', body: JSON.stringify(data) });
export const deleteUser = (id) => apiRequest(`/SPMUser/${id}`, { method: 'DELETE' });
