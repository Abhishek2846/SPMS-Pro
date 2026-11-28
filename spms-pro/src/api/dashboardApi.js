import { apiRequest } from './apiClient';

export const getDashboardSummary = () => apiRequest('/Dashboard/summary');
