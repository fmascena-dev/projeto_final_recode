import { useState } from 'react';
import { UserPlus, AlertCircle, Trash2 } from 'lucide-react';
import { useUsers } from '../../hooks/useUsers';
import { useToast } from '../../context/ToastContext';
import Button from '../../components/Button/Button';
import Modal from '../../components/Modal/Modal';
import Table from '../../components/Table/Table';
import Skeleton from '../../components/Skeleton/Skeleton';

const ROLES = ['STUDENT', 'TEACHER', 'ADMIN'];
const ROLE_LABEL = { STUDENT: 'Aluno', TEACHER: 'Professor', ADMIN: 'Administrador' };
const EMPTY = { name: '', email: '', password: '', role: 'STUDENT' };

export default function Users() {
  const { users, loading, error, createUser, updateUser, deleteUser, toggleActive } = useUsers();
  const { addToast } = useToast();
  const [modalOpen, setModalOpen]   = useState(false);
  const [editing, setEditing]       = useState(null);
  const [form, setForm]             = useState(EMPTY);
  const [formError, setFormError]   = useState('');
  const [confirmId, setConfirmId]   = useState(null);

  const openCreate = () => { setEditing(null); setForm(EMPTY); setFormError(''); setModalOpen(true); };
  const openEdit   = (u) => { setEditing(u); setForm({ name: u.name, email: u.email, password: '', role: u.role }); setFormError(''); setModalOpen(true); };
  const close      = ()  => { setModalOpen(false); setEditing(null); setFormError(''); };

  const onChange = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    try {
      if (editing) { await updateUser(editing.id, form); addToast('Usuário atualizado com sucesso!', 'success'); }
      else         { await createUser(form);              addToast('Usuário criado com sucesso!', 'success'); }
      close();
    } catch (err) {
      setFormError(err.response?.data?.message || 'Erro ao salvar usuário.');
    }
  };

  const onDelete = async () => {
    try {
      await deleteUser(confirmId);
      addToast('Usuário excluído.', 'success');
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

  const columns = ['Nome', 'E-mail', 'Papel', 'Status', 'Ações'];
  const rows = users.map(u => [
    u.name,
    u.email,
    ROLE_LABEL[u.role] || u.role,
    <span className={`badge badge--${u.active ? 'success' : 'muted'}`}>{u.active ? 'Ativo' : 'Inativo'}</span>,
    <div className="actions">
      <Button size="sm" variant="secondary" onClick={() => openEdit(u)} aria-label={`Editar usuário ${u.name}`}>Editar</Button>
      <Button size="sm" variant={u.active ? 'warning' : 'success'} onClick={() => onToggle(u.id, u.name)} aria-label={`${u.active ? 'Desativar' : 'Ativar'} usuário ${u.name}`}>
        {u.active ? 'Desativar' : 'Ativar'}
      </Button>
      <Button size="sm" variant="danger" onClick={() => setConfirmId(u.id)} aria-label={`Excluir usuário ${u.name}`}>Excluir</Button>
    </div>,
  ]);

  return (
    <div className="page">
      <div className="page__header">
        <div>
          <h1 className="page__title">Usuários</h1>
          <p className="page__subtitle">Gerencie alunos, professores e administradores do sistema</p>
        </div>
        <Button onClick={openCreate}>
          <UserPlus size={15} aria-hidden="true" /> Novo Usuário
        </Button>
      </div>

      {error && (
        <div className="alert alert--danger" role="alert">
          <AlertCircle size={16} aria-hidden="true" /> {error}
        </div>
      )}

      {loading
        ? <Skeleton rows={5} cols={5} />
        : <Table columns={columns} rows={rows} emptyMessage="Nenhum usuário cadastrado." ariaLabel="Lista de usuários" />}

      <Modal isOpen={modalOpen} onClose={close} title={editing ? 'Editar Usuário' : 'Novo Usuário'}>
        <form className="form" onSubmit={onSubmit} noValidate>
          {formError && (
            <div className="alert alert--danger" role="alert">
              <AlertCircle size={16} aria-hidden="true" /> {formError}
            </div>
          )}

          <div className="form__group">
            <label className="form__label" htmlFor="user-name">Nome <span aria-hidden="true">*</span></label>
            <input id="user-name" className="form__input" name="name" value={form.name} onChange={onChange} required minLength={2} maxLength={100} aria-required="true" />
          </div>

          <div className="form__group">
            <label className="form__label" htmlFor="user-email">E-mail <span aria-hidden="true">*</span></label>
            <input id="user-email" className="form__input" type="email" name="email" value={form.email} onChange={onChange} required aria-required="true" />
          </div>

          <div className="form__group">
            <label className="form__label" htmlFor="user-password">
              {editing ? 'Senha (deixe em branco para manter)' : 'Senha *'}
            </label>
            <input id="user-password" className="form__input" type="password" name="password" value={form.password} onChange={onChange} required={!editing} minLength={6} aria-required={!editing} />
          </div>

          <div className="form__group">
            <label className="form__label" htmlFor="user-role">Papel <span aria-hidden="true">*</span></label>
            <select id="user-role" className="form__input" name="role" value={form.role} onChange={onChange} required aria-required="true">
              {ROLES.map(r => <option key={r} value={r}>{ROLE_LABEL[r]}</option>)}
            </select>
          </div>

          <div className="form__actions">
            <Button type="button" variant="secondary" onClick={close}>Cancelar</Button>
            <Button type="submit">{editing ? 'Salvar alterações' : 'Criar usuário'}</Button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={!!confirmId} onClose={() => setConfirmId(null)} title="Confirmar exclusão" maxWidth={400}>
        <p className="confirm-body">Tem certeza que deseja excluir este usuário? Esta ação não pode ser desfeita.</p>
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
