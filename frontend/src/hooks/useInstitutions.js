import { useState, useEffect, useCallback } from 'react';
import * as api from '../api/institutionsApi';
import { minDelay } from '../utils/minDelay';

export function useInstitutions() {
  const [institutions, setInstitutions] = useState([]);
  const [loading, setLoading]           = useState(false);
  const [error, setError]               = useState(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setInstitutions(await minDelay(api.getAll()));
    } catch {
      setError('Não foi possível carregar as instituições. Verifique se o backend está rodando.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const createInstitution = async (data)     => { await api.create(data);     await fetchAll(); };
  const updateInstitution = async (id, data) => { await api.update(id, data); await fetchAll(); };
  const deleteInstitution = async (id)       => { await api.remove(id);       await fetchAll(); };
  const toggleActive      = async (id)       => { await api.toggleActive(id); await fetchAll(); };

  return { institutions, loading, error, createInstitution, updateInstitution, deleteInstitution, toggleActive, refetch: fetchAll };
}
