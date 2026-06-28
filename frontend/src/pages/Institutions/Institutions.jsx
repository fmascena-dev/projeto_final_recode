import { useState } from 'react';
import { useInstitutions } from '../../hooks/useInstitutions';
import Button from '../../components/Button/Button';
import Modal from '../../components/Modal/Modal';
import Table from '../../components/Table/Table';

const TYPES = ['PUBLIC', 'PRIVATE', 'NGO'];
const TYPE_LABEL = { PUBLIC: 'Pública', PRIVATE: 'Privada', NGO: 'ONG' };
const EMPTY = { name: '', type: 'PUBLIC', address: '', city: '', state: '', website: '' };

export default function Institutions() {
  const { institutions, loading, error, createInstitution, updateInstitution, deleteInstitution, toggleActive } = useInstitutions();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing]     = useState(null);
  const [form, setForm]           = useState(EMPTY);
  const [formError, setFormError] = useState('');

  const openCreate = () => { setEditing(null); setForm(EMPTY); setFormError(''); setModalOpen(true); };
  const openEdit   = (i) => { setEditing(i); setForm({ name: i.name, type: i.type, address: i.address, city: i.city, state: i.state, website: i.website || '' }); setFormError(''); setModalOpen(true); };
  const close      = ()  => { setModalOpen(false); setEditing(null); setFormError(''); };

  const onChange = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    try {
      if (editing) await updateInstitution(editing.id, form);
      else         await createInstitution(form);
      close();
    } catch (err) {
      setFormError(err.response?.data?.message || 'Erro ao salvar instituição.');
    }
  };

  const onDelete = async (id) => {
    if (!confirm('Deseja excluir esta instituição?')) return;
    try { await deleteInstitution(id); }
    catch (err) { alert(err.response?.data?.message || 'Erro ao excluir.'); }
  };

  const onToggle = async (id) => {
    try { await toggleActive(id); }
    catch (err) { alert(err.response?.data?.message || 'Erro ao atualizar status.'); }
  };

  const columns = ['Nome', 'Tipo', 'Cidade', 'Estado', 'Status', 'Ações'];
  const rows = institutions.map(i => [
    i.name,
    <span className="badge badge--info">{TYPE_LABEL[i.type] || i.type}</span>,
    i.city,
    i.state,
    <span className={`badge badge--${i.active ? 'success' : 'muted'}`}>{i.active ? 'Ativa' : 'Inativa'}</span>,
    <div className="actions">
      <Button size="sm" onClick={() => openEdit(i)}>Editar</Button>
      <Button size="sm" variant={i.active ? 'warning' : 'success'} onClick={() => onToggle(i.id)}>
        {i.active ? 'Desativar' : 'Ativar'}
      </Button>
      <Button size="sm" variant="danger" onClick={() => onDelete(i.id)}>Excluir</Button>
    </div>,
  ]);

  return (
    <div className="page">
      <div className="page__header">
        <div>
          <h1 className="page__title">Instituições</h1>
          <p className="page__subtitle">Escolas, universidades e ONGs parceiras da plataforma</p>
        </div>
        <Button onClick={openCreate}>+ Nova Instituição</Button>
      </div>

      {error && <div className="alert alert--danger">{error}</div>}
      {loading ? <div className="loading">Carregando...</div>
               : <Table columns={columns} rows={rows} emptyMessage="Nenhuma instituição cadastrada." />}

      <Modal isOpen={modalOpen} onClose={close} title={editing ? 'Editar Instituição' : 'Nova Instituição'}>
        <form className="form" onSubmit={onSubmit}>
          {formError && <div className="alert alert--danger">{formError}</div>}

          <div className="form__group">
            <label className="form__label">Nome *</label>
            <input className="form__input" name="name" value={form.name} onChange={onChange} required />
          </div>

          <div className="form__group">
            <label className="form__label">Tipo *</label>
            <select className="form__input" name="type" value={form.type} onChange={onChange} required>
              {TYPES.map(t => <option key={t} value={t}>{TYPE_LABEL[t]}</option>)}
            </select>
          </div>

          <div className="form__group">
            <label className="form__label">Endereço *</label>
            <input className="form__input" name="address" value={form.address} onChange={onChange} required />
          </div>

          <div className="form__row">
            <div className="form__group">
              <label className="form__label">Cidade *</label>
              <input className="form__input" name="city" value={form.city} onChange={onChange} required />
            </div>
            <div className="form__group">
              <label className="form__label">Estado (UF) *</label>
              <input className="form__input" name="state" value={form.state} onChange={onChange} required maxLength={2} style={{ textTransform: 'uppercase' }} />
            </div>
          </div>

          <div className="form__group">
            <label className="form__label">Site (opcional)</label>
            <input className="form__input" type="url" name="website" value={form.website} onChange={onChange} placeholder="https://..." />
          </div>

          <div className="form__actions">
            <Button type="button" variant="secondary" onClick={close}>Cancelar</Button>
            <Button type="submit">{editing ? 'Salvar' : 'Criar'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
