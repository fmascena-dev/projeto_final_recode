import api from './axios';

const BASE = '/institutions';

export const getAll       = ()         => api.get(BASE).then(r => r.data);
export const getById      = (id)       => api.get(`${BASE}/${id}`).then(r => r.data);
export const create       = (data)     => api.post(BASE, data).then(r => r.data);
export const update       = (id, data) => api.put(`${BASE}/${id}`, data).then(r => r.data);
export const remove       = (id)       => api.delete(`${BASE}/${id}`);
export const toggleActive = (id)       => api.patch(`${BASE}/${id}/toggle-active`).then(r => r.data);
