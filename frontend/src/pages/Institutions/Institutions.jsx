import { useState } from 'react';
import { AlertCircle, Trash2, PlusCircle } from 'lucide-react';
import { useInstitutions } from '../../hooks/useInstitutions';
import { useToast } from '../../context/ToastContext';
import Button from '../../components/Button/Button';
import Modal from '../../components/Modal/Modal';
import Table from '../../components/Table/Table';
import Skeleton from '../../components/Skeleton/Skeleton';

const TYPES = ['PUBLIC', 'PRIVATE', 'NGO'];
const TYPE_LABEL = { PUBLIC: 'Pública', PRIVATE: 'Privada', NGO: 'ONG' };
const TYPE_BADGE = { PUBLIC: 'info', PRIVATE: 'accent', NGO: 'warning' };
const EMPTY = { name: '', type: 'PUBLIC', address: '', city: '', state: '', website: '' };

export default function Institutions() {
  const { institutions, loading, error, createInstitution, updateInstitution, deleteInstitution, toggleActive } = useInstitutions();
  const { addToast } = useToast();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing]     = useState(null);
  const [form, setForm]           = useState(EMPTY);
  const [formError, setFormError] = useState('');
  const [confirmId, setConfirmId] = useState(null);

  const openCreate = () => { setEditing(null); setForm(EMPTY); setFormError(''); setModalOpen(true); };
  const openEdit   = (i) => { setEditing(i); setForm({ name: i.name, type: i.type, address: i.address, city: i.city, state: i.state, website: i.website || '' }); setFormError(''); setModalOpen(true); };
  const close      = ()  => { setModalOpen(false); setEditing(null); setFormError(''); };

  const onChange = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    try {
      if (editing) { await updateInstitution(editing.id, form); addToast('Instituição atualizada com sucesso!', 'success'); }
      else         { await createInstitution(form);              addToast('Instituição criada com sucesso!', 'success'); }
      close();
    } catch (err) {
      setFormError(err.response?.data?.message || 'Erro ao salvar instituição.');
    }
  };

  const onDelete = async () => {
    try {
      await deleteInstitution(confirmId);
      addToast('Instituição excluída.', 'success');
    } catch (err) {
      addToast(err.response?.data?.message || 'Erro ao excluir.', 'danger');
    } finally {
      setConfirmId(null);
    }
  };

  const onToggle = async (id, name) => {
    try {
      await toggleActive(id);
      addToast(`Status de "${name}" atualizado.`, 'success');
    } catch (err) {
      addToast(err.response?.data?.message || 'Erro ao atualizar status.', 'danger');
    }
  };

  const columns = ['Nome', 'Tipo', 'Cidade', 'Estado', 'Status', 'Ações'];
  const rows = institutions.map(i => [
    i.name,
    <span className={`badge badge--${TYPE_BADGE[i.type] || 'muted'}`}>{TYPE_LABEL[i.type] || i.type}</span>,
    i.city,
    i.state,
    <span className={`badge badge--${i.active ? 'success' : 'muted'}`}>{i.active ? 'Ativa' : 'Inativa'}</span>,
    <div className="actions">
      <Button size="sm" variant="secondary" onClick={() => openEdit(i)} aria-label={`Editar instituição ${i.name}`}>Editar</Button>
      <Button size="sm" variant={i.active ? 'warning' : 'success'} onClick={() => onToggle(i.id, i.name)} aria-label={`${i.active ? 'Desativar' : 'Ativar'} instituição ${i.name}`}>
        {i.active ? 'Desativar' : 'Ativar'}
      </Button>
      <Button size="sm" variant="danger" onClick={() => setConfirmId(i.id)} aria-label={`Excluir instituição ${i.name}`}>Excluir</Button>
    </div>,
  ]);

  return (
    <div className="page">
      <div className="page__header">
        <div>
          <h1 className="page__title">Instituições</h1>
          <p className="page__subtitle">Escolas, universidades e ONGs parceiras da plataforma</p>
        </div>
        <Button onClick={openCreate}>
          <PlusCircle size={15} aria-hidden="true" /> Nova Instituição
        </Button>
      </div>

      {error && (
        <div className="alert alert--danger" role="alert">
          <AlertCircle size={16} aria-hidden="true" /> {error}
        </div>
      )}

      {loading
        ? <Skeleton rows={5} cols={6} />
        : <Table columns={columns} rows={rows} emptyMessage="Nenhuma instituição cadastrada." ariaLabel="Lista de instituições" />}

      <Modal isOpen={modalOpen} onClose={close} title={editing ? 'Editar Instituição' : 'Nova Instituição'}>
        <form className="form" onSubmit={onSubmit} noValidate>
          {formError && (
            <div className="alert alert--danger" role="alert">
              <AlertCircle size={16} aria-hidden="true" /> {formError}
            </div>
          )}

          <div className="form__group">
            <label className="form__label" htmlFor="inst-name">Nome <span aria-hidden="true">*</span></label>
            <input id="inst-name" className="form__input" name="name" value={form.name} onChange={onChange} required aria-required="true" />
          </div>

          <div className="form__group">
            <label className="form__label" htmlFor="inst-type">Tipo <span aria-hidden="true">*</span></label>
            <select id="inst-type" className="form__input" name="type" value={form.type} onChange={onChange} required aria-required="true">
              {TYPES.map(t => <option key={t} value={t}>{TYPE_LABEL[t]}</option>)}
            </select>
          </div>

          <div className="form__group">
            <label className="form__label" htmlFor="inst-address">Endereço <span aria-hidden="true">*</span></label>
            <input id="inst-address" className="form__input" name="address" value={form.address} onChange={onChange} required aria-required="true" />
          </div>

          <div className="form__row">
            <div className="form__group">
              <label className="form__label" htmlFor="inst-city">Cidade <span aria-hidden="true">*</span></label>
              <input id="inst-city" className="form__input" name="city" value={form.city} onChange={onChange} required aria-required="true" />
            </div>
            <div className="form__group">
              <label className="form__label" htmlFor="inst-state">Estado (UF) <span aria-hidden="true">*</span></label>
              <input id="inst-state" className="form__input" name="state" value={form.state} onChange={onChange} required maxLength={2} style={{ textTransform: 'uppercase' }} aria-required="true" />
            </div>
          </div>

          <div className="form__group">
            <label className="form__label" htmlFor="inst-website">Site (opcional)</label>
            <input id="inst-website" className="form__input" type="url" name="website" value={form.website} onChange={onChange} placeholder="https://..." />
          </div>

          <div className="form__actions">
            <Button type="button" variant="secondary" onClick={close}>Cancelar</Button>
            <Button type="submit">{editing ? 'Salvar alterações' : 'Criar instituição'}</Button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={!!confirmId} onClose={() => setConfirmId(null)} title="Confirmar exclusão" maxWidth={400}>
        <p className="confirm-body">Tem certeza que deseja excluir esta instituição? Esta ação não pode ser desfeita.</p>
        <div className="form__actions">
          <Button variant="secondary" onClick={() => setConfirmId(null)}>Cancelar</Button>
          <Button variant="danger" onClick={onDelete}>
            <Trash2 size={14} aria-hidden="true" /> Excluir
          </Button>
        </div>
      </Modal>
    </div>
  );
}
