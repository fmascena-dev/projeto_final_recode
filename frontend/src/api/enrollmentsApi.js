import api from './axios';

const BASE = '/enrollments';

export const getAll        = ()               => api.get(BASE).then(r => r.data);
export const getById       = (id)             => api.get(`${BASE}/${id}`).then(r => r.data);
export const getByStudent  = (studentId)      => api.get(`${BASE}/student/${studentId}`).then(r => r.data);
export const getByCourse   = (courseId)       => api.get(`${BASE}/course/${courseId}`).then(r => r.data);
export const create        = (data)           => api.post(BASE, data).then(r => r.data);
export const update        = (id, data)       => api.put(`${BASE}/${id}`, data).then(r => r.data);
export const updateStatus  = (id, status)     => api.patch(`${BASE}/${id}/status/${status}`).then(r => r.data);
export const remove        = (id)             => api.delete(`${BASE}/${id}`);
