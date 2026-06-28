import { useState, useEffect } from 'react';
import { useCourses } from '../../hooks/useCourses';
import Button from '../../components/Button/Button';
import Modal from '../../components/Modal/Modal';
import Table from '../../components/Table/Table';
import * as institutionsApi from '../../api/institutionsApi';
import * as usersApi from '../../api/usersApi';

const CATEGORIES = ['LITERACY','MATHEMATICS','SCIENCE','TECHNOLOGY','ARTS','LANGUAGES','PROFESSIONAL_TRAINING','CITIZENSHIP'];
const LEVELS     = ['BASIC','INTERMEDIATE','ADVANCED'];

const CATEGORY_LABEL = {
  LITERACY: 'Alfabetização', MATHEMATICS: 'Matemática', SCIENCE: 'Ciências',
  TECHNOLOGY: 'Tecnologia',  ARTS: 'Artes',             LANGUAGES: 'Idiomas',
  PROFESSIONAL_TRAINING: 'Formação Profissional',        CITIZENSHIP: 'Cidadania',
};
const LEVEL_LABEL = { BASIC: 'Básico', INTERMEDIATE: 'Intermediário', ADVANCED: 'Avançado' };

const EMPTY = { title: '', description: '', category: 'TECHNOLOGY', level: 'BASIC', durationHours: '', maxStudents: '', institutionId: '', instructorId: '' };

export default function Courses() {
  const { courses, loading, error, createCourse, updateCourse, deleteCourse, toggleActive } = useCourses();
  const [modalOpen, setModalOpen]       = useState(false);
  const [editing, setEditing]           = useState(null);
  const [form, setForm]                 = useState(EMPTY);
  const [formError, setFormError]       = useState('');
  const [institutions, setInstitutions] = useState([]);
  const [instructors, setInstructors]   = useState([]);

  useEffect(() => {
    institutionsApi.getAll().then(setInstitutions).catch(() => {});
    usersApi.getAll()
      .then(users => setInstructors(users.filter(u => u.role === 'TEACHER' || u.role === 'ADMIN')))
      .catch(() => {});
  }, []);

  const openCreate = () => { setEditing(null); setForm(EMPTY); setFormError(''); setModalOpen(true); };
  const openEdit   = (c) => {
    setEditing(c);
    setForm({
      title: c.title, description: c.description || '', category: c.category,
      level: c.level, durationHours: c.durationHours, maxStudents: c.maxStudents || '',
      institutionId: c.institutionId || '', instructorId: c.instructorId || '',
    });
    setFormError('');
    setModalOpen(true);
  };
  const close = () => { setModalOpen(false); setEditing(null); setFormError(''); };

  const onChange = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    const payload = {
      ...form,
      durationHours: Number(form.durationHours),
      maxStudents:   form.maxStudents   ? Number(form.maxStudents)   : null,
      institutionId: form.institutionId ? Number(form.institutionId) : null,
      instructorId:  form.instructorId  ? Number(form.instructorId)  : null,
    };
    try {
      if (editing) await updateCourse(editing.id, payload);
      else         await createCourse(payload);
      close();
    } catch (err) {
      setFormError(err.response?.data?.message || 'Erro ao salvar curso.');
    }
  };

  const onDelete = async (id) => {
    if (!confirm('Deseja excluir este curso?')) return;
    try { await deleteCourse(id); }
    catch (err) { alert(err.response?.data?.message || 'Erro ao excluir.'); }
  };

  const onToggle = async (id) => {
    try { await toggleActive(id); }
    catch (err) { alert(err.response?.data?.message || 'Erro ao atualizar status.'); }
  };

  const columns = ['Título', 'Categoria', 'Nível', 'Carga Horária', 'Instituição', 'Status', 'Ações'];
  const rows = courses.map(c => [
    c.title,
    <span className="badge badge--info">{CATEGORY_LABEL[c.category] || c.category}</span>,
    LEVEL_LABEL[c.level] || c.level,
    `${c.durationHours}h`,
    c.institutionName || '—',
    <span className={`badge badge--${c.active ? 'success' : 'muted'}`}>{c.active ? 'Ativo' : 'Inativo'}</span>,
    <div className="actions">
      <Button size="sm" onClick={() => openEdit(c)} aria-label={`Editar curso ${c.title}`}>Editar</Button>
      <Button size="sm" variant={c.active ? 'warning' : 'success'} onClick={() => onToggle(c.id)} aria-label={`${c.active ? 'Desativar' : 'Ativar'} curso ${c.title}`}>
        {c.active ? 'Desativar' : 'Ativar'}
      </Button>
      <Button size="sm" variant="danger" onClick={() => onDelete(c.id)} aria-label={`Excluir curso ${c.title}`}>Excluir</Button>
    </div>,
  ]);

  return (
    <div className="page">
      <div className="page__header">
        <div>
          <h1 className="page__title">Cursos</h1>
          <p className="page__subtitle">Catálogo de cursos educacionais disponíveis na plataforma</p>
        </div>
        <Button onClick={openCreate}>+ Novo Curso</Button>
      </div>

      {error && <div className="alert alert--danger" role="alert">{error}</div>}
      {loading
        ? <div className="loading" aria-live="polite" aria-busy="true">Carregando...</div>
        : <Table columns={columns} rows={rows} emptyMessage="Nenhum curso cadastrado." ariaLabel="Lista de cursos" />}

      <Modal isOpen={modalOpen} onClose={close} title={editing ? 'Editar Curso' : 'Novo Curso'}>
        <form className="form" onSubmit={onSubmit} noValidate>
          {formError && <div className="alert alert--danger" role="alert">{formError}</div>}

          <div className="form__group">
            <label className="form__label" htmlFor="course-title">Título *</label>
            <input id="course-title" className="form__input" name="title" value={form.title} onChange={onChange} required aria-required="true" />
          </div>

          <div className="form__group">
            <label className="form__label" htmlFor="course-description">Descrição</label>
            <textarea id="course-description" className="form__input" name="description" value={form.description} onChange={onChange} />
          </div>

          <div className="form__row">
            <div className="form__group">
              <label className="form__label" htmlFor="course-category">Categoria *</label>
              <select id="course-category" className="form__input" name="category" value={form.category} onChange={onChange} required aria-required="true">
                {CATEGORIES.map(c => <option key={c} value={c}>{CATEGORY_LABEL[c]}</option>)}
              </select>
            </div>
            <div className="form__group">
              <label className="form__label" htmlFor="course-level">Nível *</label>
              <select id="course-level" className="form__input" name="level" value={form.level} onChange={onChange} required aria-required="true">
                {LEVELS.map(l => <option key={l} value={l}>{LEVEL_LABEL[l]}</option>)}
              </select>
            </div>
          </div>

          <div className="form__row">
            <div className="form__group">
              <label className="form__label" htmlFor="course-duration">Carga Horária (h) *</label>
              <input id="course-duration" className="form__input" type="number" name="durationHours" value={form.durationHours} onChange={onChange} required min={1} aria-required="true" />
            </div>
            <div className="form__group">
              <label className="form__label" htmlFor="course-max">Máx. de Alunos</label>
              <input id="course-max" className="form__input" type="number" name="maxStudents" value={form.maxStudents} onChange={onChange} min={1} />
            </div>
          </div>

          <div className="form__group">
            <label className="form__label" htmlFor="course-institution">Instituição</label>
            <select id="course-institution" className="form__input" name="institutionId" value={form.institutionId} onChange={onChange}>
              <option value="">— Selecione (opcional) —</option>
              {institutions.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}
            </select>
          </div>

          <div className="form__group">
            <label className="form__label" htmlFor="course-instructor">Instrutor</label>
            <select id="course-instructor" className="form__input" name="instructorId" value={form.instructorId} onChange={onChange}>
              <option value="">— Selecione (opcional) —</option>
              {instructors.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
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
