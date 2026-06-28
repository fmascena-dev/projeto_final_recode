import { useState } from 'react';
import { useUsers } from '../../hooks/useUsers';
import Button from '../../components/Button/Button';
import Modal from '../../components/Modal/Modal';
import Table from '../../components/Table/Table';

const ROLES = ['STUDENT', 'TEACHER', 'ADMIN'];
const ROLE_LABEL = { STUDENT: 'Aluno', TEACHER: 'Professor', ADMIN: 'Administrador' };
const EMPTY = { name: '', email: '', password: '', role: 'STUDENT' };

export default function Users() {
  const { users, loading, error, createUser, updateUser, deleteUser, toggleActive } = useUsers();
  const [modalOpen, setModalOpen]   = useState(false);
  const [editing, setEditing]       = useState(null);
  const [form, setForm]             = useState(EMPTY);
  const [formError, setFormError]   = useState('');

  const openCreate = () => { setEditing(null); setForm(EMPTY); setFormError(''); setModalOpen(true); };
  const openEdit   = (u) => { setEditing(u); setForm({ name: u.name, email: u.email, password: '', role: u.role }); setFormError(''); setModalOpen(true); };
  const close      = ()  => { setModalOpen(false); setEditing(null); setFormError(''); };

  const onChange = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    try {
      if (editing) await updateUser(editing.id, form);
      else         await createUser(form);
      close();
    } catch (err) {
      setFormError(err.response?.data?.message || 'Erro ao salvar usuário.');
    }
  };

  const onDelete = async (id) => {
    if (!confirm('Deseja excluir este usuário?')) return;
    try { await deleteUser(id); }
    catch (err) { alert(err.response?.data?.message || 'Erro ao excluir.'); }
  };

  const onToggle = async (id) => {
    try { await toggleActive(id); }
    catch (err) { alert(err.response?.data?.message || 'Erro ao atualizar status.'); }
  };

  const columns = ['Nome', 'E-mail', 'Papel', 'Status', 'Ações'];
  const rows = users.map(u => [
    u.name,
    u.email,
    ROLE_LABEL[u.role] || u.role,
    <span className={`badge badge--${u.active ? 'success' : 'muted'}`}>{u.active ? 'Ativo' : 'Inativo'}</span>,
    <div className="actions">
      <Button size="sm" onClick={() => openEdit(u)} aria-label={`Editar usuário ${u.name}`}>Editar</Button>
      <Button size="sm" variant={u.active ? 'warning' : 'success'} onClick={() => onToggle(u.id)} aria-label={`${u.active ? 'Desativar' : 'Ativar'} usuário ${u.name}`}>
        {u.active ? 'Desativar' : 'Ativar'}
      </Button>
      <Button size="sm" variant="danger" onClick={() => onDelete(u.id)} aria-label={`Excluir usuário ${u.name}`}>Excluir</Button>
    </div>,
  ]);

  return (
    <div className="page">
      <div className="page__header">
        <div>
          <h1 className="page__title">Usuários</h1>
          <p className="page__subtitle">Gerencie alunos, professores e administradores do sistema</p>
        </div>
        <Button onClick={openCreate}>+ Novo Usuário</Button>
      </div>

      {error && <div className="alert alert--danger" role="alert">{error}</div>}
      {loading
        ? <div className="loading" aria-live="polite" aria-busy="true">Carregando...</div>
        : <Table columns={columns} rows={rows} emptyMessage="Nenhum usuário cadastrado." ariaLabel="Lista de usuários" />}

      <Modal isOpen={modalOpen} onClose={close} title={editing ? 'Editar Usuário' : 'Novo Usuário'}>
        <form className="form" onSubmit={onSubmit} noValidate>
          {formError && <div className="alert alert--danger" role="alert">{formError}</div>}

          <div className="form__group">
            <label className="form__label" htmlFor="user-name">Nome *</label>
            <input id="user-name" className="form__input" name="name" value={form.name} onChange={onChange} required minLength={2} maxLength={100} aria-required="true" />
          </div>

          <div className="form__group">
            <label className="form__label" htmlFor="user-email">E-mail *</label>
            <input id="user-email" className="form__input" type="email" name="email" value={form.email} onChange={onChange} required aria-required="true" />
          </div>

          <div className="form__group">
            <label className="form__label" htmlFor="user-password">
              {editing ? 'Senha (deixe em branco para manter)' : 'Senha *'}
            </label>
            <input id="user-password" className="form__input" type="password" name="password" value={form.password} onChange={onChange} required={!editing} minLength={6} aria-required={!editing} />
          </div>

          <div className="form__group">
            <label className="form__label" htmlFor="user-role">Papel *</label>
            <select id="user-role" className="form__input" name="role" value={form.role} onChange={onChange} required aria-required="true">
              {ROLES.map(r => <option key={r} value={r}>{ROLE_LABEL[r]}</option>)}
            </select>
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
