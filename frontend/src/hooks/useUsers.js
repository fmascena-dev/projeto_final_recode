import { useState, useEffect, useCallback } from 'react';
import * as api from '../api/usersApi';
import { minDelay } from '../utils/minDelay';

export function useUsers() {
  const [users, setUsers]     = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setUsers(await minDelay(api.getAll()));
    } catch {
      setError('Não foi possível carregar os usuários. Verifique se o backend está rodando.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const createUser      = async (data)     => { await api.create(data);          await fetchAll(); };
  const updateUser      = async (id, data) => { await api.update(id, data);      await fetchAll(); };
  const deleteUser      = async (id)       => { await api.remove(id);            await fetchAll(); };
  const toggleActive    = async (id)       => { await api.toggleActive(id);      await fetchAll(); };

  return { users, loading, error, createUser, updateUser, deleteUser, toggleActive, refetch: fetchAll };
}
