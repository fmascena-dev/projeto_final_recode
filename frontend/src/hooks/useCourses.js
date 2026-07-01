import { useState, useEffect, useCallback } from 'react';
import * as api from '../api/coursesApi';
import { minDelay } from '../utils/minDelay';

export function useCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setCourses(await minDelay(api.getAll()));
    } catch {
      setError('Não foi possível carregar os cursos. Verifique se o backend está rodando.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const createCourse = async (data)     => { await api.create(data);     await fetchAll(); };
  const updateCourse = async (id, data) => { await api.update(id, data); await fetchAll(); };
  const deleteCourse = async (id)       => { await api.remove(id);       await fetchAll(); };
  const toggleActive = async (id)       => { await api.toggleActive(id); await fetchAll(); };

  return { courses, loading, error, createCourse, updateCourse, deleteCourse, toggleActive, refetch: fetchAll };
}
