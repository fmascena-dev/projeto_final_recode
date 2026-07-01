import { useState, useEffect, useCallback } from 'react';
import * as api from '../api/enrollmentsApi';
import { minDelay } from '../utils/minDelay';

export function useEnrollments() {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading]         = useState(false);
  const [error, setError]             = useState(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setEnrollments(await minDelay(api.getAll()));
    } catch {
      setError('Não foi possível carregar as matrículas. Verifique se o backend está rodando.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const createEnrollment = async (data)         => { await api.create(data);            await fetchAll(); };
  const updateEnrollment = async (id, data)     => { await api.update(id, data);        await fetchAll(); };
  const updateStatus     = async (id, status)   => { await api.updateStatus(id, status);await fetchAll(); };
  const deleteEnrollment = async (id)           => { await api.remove(id);              await fetchAll(); };

  return { enrollments, loading, error, createEnrollment, updateEnrollment, updateStatus, deleteEnrollment, refetch: fetchAll };
}
