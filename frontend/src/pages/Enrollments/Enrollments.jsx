import { useState, useEffect } from 'react';
import { PlusCircle, AlertCircle, Trash2 } from 'lucide-react';
import { useEnrollments } from '../../hooks/useEnrollments';
import { useToast } from '../../context/ToastContext';
import Button from '../../components/Button/Button';
import Modal from '../../components/Modal/Modal';
import Table from '../../components/Table/Table';
import Skeleton from '../../components/Skeleton/Skeleton';
import * as usersApi from '../../api/usersApi';
import * as coursesApi from '../../api/coursesApi';

const STATUSES      = ['PENDING','ACTIVE','COMPLETED','CANCELLED'];
const STATUS_LABEL  = { PENDING: 'Pendente', ACTIVE: 'Ativo', COMPLETED: 'Concluído', CANCELLED: 'Cancelado' };
const STATUS_BADGE  = { PENDING: 'warning', ACTIVE: 'info', COMPLETED: 'success', CANCELLED: 'muted' };

const EMPTY_CREATE  = { studentId: '', courseId: '' };
const EMPTY_EDIT    = { progress: 0, status: 'ACTIVE' };

export default function Enrollments() {
  const { enrollments, loading, error, createEnrollment, updateEnrollment, updateStatus, deleteEnrollment } = useEnrollments();
  const { addToast } = useToast();
  const [createOpen, setCreateOpen]   = useState(false);
  const [editOpen, setEditOpen]       = useState(false);
  const [editing, setEditing]         = useState(null);
  const [createForm, setCreateForm]   = useState(EMPTY_CREATE);
  const [editForm, setEditForm]       = useState(EMPTY_EDIT);
  const [formError, setFormError]     = useState('');
  const [confirmId, setConfirmId]     = useState(null);
  const [students, setStudents]       = useState([]);
  const [courses, setCourses]         = useState([]);

  useEffect(() => {
    usersApi.getAll().then(u => setStudents(u.filter(x => x.role === 'STUDENT'))).catch(() => {});
    coursesApi.getAll().then(setCourses).catch(() => {});
  }, []);

  const openCreate = () => { setCreateForm(EMPTY_CREATE); setFormError(''); setCreateOpen(true); };
  const openEdit   = (e) => { setEditing(e); setEditForm({ progress: e.progress, status: e.status }); setFormError(''); setEditOpen(true); };
  const closeCreate = () => { setCreateOpen(false); setFormError(''); };
  const closeEdit   = () => { setEditOpen(false); setEditing(null); setFormError(''); };

  const onCreateChange = (e) => setCreateForm(p => ({ ...p, [e.target.name]: e.target.value }));
  const onEditChange   = (e) => setEditForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const onCreateSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    try {
      await createEnrollment({ studentId: Number(createForm.studentId), courseId: Number(createForm.courseId) });
      addToast('Matrícula criada com sucesso!', 'success');
      closeCreate();
    } catch (err) {
      setFormError(err.response?.data?.message || 'Erro ao criar matrícula.');
    }
  };

  const onEditSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    try {
      await updateStatus(editing.id, editForm.status);
      if (Number(editForm.progress) !== editing.progress) {
        await updateEnrollment(editing.id, { studentId: editing.studentId, courseId: editing.courseId, progress: Number(editForm.progress) });
      }
      addToast('Matrícula atualizada com sucesso!', 'success');
      closeEdit();
    } catch (err) {
      setFormError(err.response?.data?.message || 'Erro ao atualizar matrícula.');
    }
  };

  const onDelete = async () => {
    try {
      await deleteEnrollment(confirmId);
      addToast('Matrícula excluída.', 'success');
    } catch (err) {
      addToast(err.response?.data?.message || 'Erro ao excluir.', 'danger');
    } finally {
      setConfirmId(null);
    }
  };

  const columns = ['Aluno', 'Curso', 'Status', 'Progresso', 'Matriculado em', 'Ações'];
  const rows = enrollments.map(e => [
    e.studentName,
    e.courseTitle,
    <span className={`badge badge--${STATUS_BADGE[e.status] || 'muted'}`}>{STATUS_LABEL[e.status] || e.status}</span>,
    <div className="progress-bar" role="progressbar" aria-valuenow={e.progress} aria-valuemin={0} aria-valuemax={100} aria-label={`Progresso: ${e.progress}%`}>
      <div className="progress-bar__track">
        <div className="progress-bar__fill" style={{ width: `${e.progress}%` }} />
      </div>
      <span className="progress-bar__label" aria-hidden="true">{e.progress}%</span>
    </div>,
    new Date(e.enrolledAt).toLocaleDateString('pt-BR'),
    <div className="actions">
      <Button size="sm" variant="secondary" onClick={() => openEdit(e)} aria-label={`Editar matrícula de ${e.studentName}`}>Editar</Button>
      <Button size="sm" variant="danger" onClick={() => setConfirmId(e.id)} aria-label={`Excluir matrícula de ${e.studentName}`}>Excluir</Button>
    </div>,
  ]);

  return (
    <div className="page">
      <div className="page__header">
        <div>
          <h1 className="page__title">Matrículas</h1>
          <p className="page__subtitle">Controle de matrículas e acompanhamento do progresso dos alunos</p>
        </div>
        <Button onClick={openCreate}>
          <PlusCircle size={15} aria-hidden="true" /> Nova Matrícula
        </Button>
      </div>

      {error && (
        <div className="alert alert--danger" role="alert">
          <AlertCircle size={16} aria-hidden="true" /> {error}
        </div>
      )}

      {loading
        ? <Skeleton rows={5} cols={6} />
        : <Table columns={columns} rows={rows} emptyMessage="Nenhuma matrícula registrada." ariaLabel="Lista de matrículas" />}

      <Modal isOpen={createOpen} onClose={closeCreate} title="Nova Matrícula">
        <form className="form" onSubmit={onCreateSubmit} noValidate>
          {formError && (
            <div className="alert alert--danger" role="alert">
              <AlertCircle size={16} aria-hidden="true" /> {formError}
            </div>
          )}

          <div className="form__group">
            <label className="form__label" htmlFor="enroll-student">Aluno <span aria-hidden="true">*</span></label>
            <select id="enroll-student" className="form__input" name="studentId" value={createForm.studentId} onChange={onCreateChange} required aria-required="true">
              <option value="">— Selecione o aluno —</option>
              {students.map(s => <option key={s.id} value={s.id}>{s.name} ({s.email})</option>)}
            </select>
          </div>

          <div className="form__group">
            <label className="form__label" htmlFor="enroll-course">Curso <span aria-hidden="true">*</span></label>
            <select id="enroll-course" className="form__input" name="courseId" value={createForm.courseId} onChange={onCreateChange} required aria-required="true">
              <option value="">— Selecione o curso —</option>
              {courses.filter(c => c.active).map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
            </select>
          </div>

          <div className="form__actions">
            <Button type="button" variant="secondary" onClick={closeCreate}>Cancelar</Button>
            <Button type="submit">Matricular</Button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={editOpen} onClose={closeEdit} title="Editar Matrícula">
        <form className="form" onSubmit={onEditSubmit} noValidate>
          {formError && (
            <div className="alert alert--danger" role="alert">
              <AlertCircle size={16} aria-hidden="true" /> {formError}
            </div>
          )}

          <div className="form__group">
            <label className="form__label" htmlFor="enroll-status">Status</label>
            <select id="enroll-status" className="form__input" name="status" value={editForm.status} onChange={onEditChange}>
              {STATUSES.map(s => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
            </select>
          </div>

          <div className="form__group">
            <label className="form__label" htmlFor="enroll-progress">Progresso: {editForm.progress}%</label>
            <input
              id="enroll-progress"
              className="form__input"
              type="range"
              name="progress"
              min={0}
              max={100}
              value={editForm.progress}
              onChange={onEditChange}
              aria-valuenow={editForm.progress}
              aria-valuemin={0}
              aria-valuemax={100}
              style={{ padding: '0.5rem 0', cursor: 'pointer' }}
            />
          </div>

          <div className="form__actions">
            <Button type="button" variant="secondary" onClick={closeEdit}>Cancelar</Button>
            <Button type="submit">Salvar</Button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={!!confirmId} onClose={() => setConfirmId(null)} title="Confirmar exclusão" maxWidth={400}>
        <p className="confirm-body">Tem certeza que deseja excluir esta matrícula? Esta ação não pode ser desfeita.</p>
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
