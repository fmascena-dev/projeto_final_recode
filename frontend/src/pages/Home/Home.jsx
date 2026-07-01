import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Users, Building2, BookOpen, ClipboardList, XCircle, CheckCircle2, GraduationCap, TrendingUp, Handshake, Sprout, BarChart3, ArrowRight } from 'lucide-react';
import Card from '../../components/Card/Card';
import * as usersApi from '../../api/usersApi';
import * as coursesApi from '../../api/coursesApi';
import * as institutionsApi from '../../api/institutionsApi';
import * as enrollmentsApi from '../../api/enrollmentsApi';
import './Home.css';

const PROBLEMS = [
  'Falta de visibilidade sobre cursos e vagas disponíveis',
  'Processos manuais e descentralizados de matrícula',
  'Sem controle de progresso e conclusão dos alunos',
];

const ODS_PILLARS = [
  { label: 'Inclusiva',       icon: CheckCircle2 },
  { label: 'Equitativa',      icon: CheckCircle2 },
  { label: 'De qualidade',    icon: CheckCircle2 },
  { label: 'Contínua',        icon: CheckCircle2 },
];

const AUDIENCE = [
  { icon: GraduationCap, title: 'Alunos',        desc: 'Estudantes em busca de cursos que ampliem suas competências e abram novas oportunidades profissionais e sociais.' },
  { icon: Users,          title: 'Professores',   desc: 'Educadores que desejam cadastrar e gerir seus cursos, acompanhar o progresso dos alunos e ampliar seu alcance.' },
  { icon: Building2,      title: 'Instituições',  desc: 'Escolas públicas, privadas e ONGs que precisam de uma ferramenta acessível para centralizar sua oferta educacional.' },
];

const IMPACT = [
  { icon: TrendingUp, title: 'Acesso à educação',     desc: 'Ampliar o alcance de cursos e programas educacionais para comunidades vulneráveis.' },
  { icon: Handshake,  title: 'Inclusão digital',       desc: 'Facilitar o acesso de instituições públicas a ferramentas modernas de gestão.' },
  { icon: Sprout,     title: 'Desenvolvimento social', desc: 'Fomentar o aprendizado contínuo como motor de transformação social e econômica.' },
  { icon: BarChart3,  title: 'Gestão com dados',       desc: 'Oferecer visibilidade do progresso dos alunos para decisões educacionais melhores.' },
];

const fadeUp = (delay = 0, reduced = false) => ({
  initial: { opacity: 0, y: reduced ? 0 : 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5, delay, ease: [0.25, 0.46, 0.45, 0.94] },
});

export default function Home() {
  const [stats, setStats] = useState({ users: 0, courses: 0, institutions: 0, enrollments: 0 });
  const reduced = useReducedMotion();

  useEffect(() => {
    Promise.allSettled([
      usersApi.getAll(),
      coursesApi.getAll(),
      institutionsApi.getAll(),
      enrollmentsApi.getAll(),
    ]).then(([u, c, i, e]) => {
      setStats({
        users:        u.status === 'fulfilled' ? u.value.length : 0,
        courses:      c.status === 'fulfilled' ? c.value.length : 0,
        institutions: i.status === 'fulfilled' ? i.value.length : 0,
        enrollments:  e.status === 'fulfilled' ? e.value.length : 0,
      });
    });
  }, []);

  return (
    <div className="home">

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__bg-number" aria-hidden="true">4</div>

        <div className="container hero__content">
          <motion.div
            initial={{ opacity: 0, y: reduced ? 0 : 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <span className="hero__eyebrow">
              ONU — Objetivo de Desenvolvimento Sustentável nº 4
            </span>
            <h1 id="hero-title" className="hero__title">
              Educação de<br />
              <span className="hero__title-accent">Qualidade</span><br />
              para Todos
            </h1>
            <p className="hero__desc">
              Plataforma de gestão educacional alinhada ao ODS 4 da ONU. Conectamos alunos, professores
              e instituições para democratizar o acesso a uma educação inclusiva e de qualidade.
            </p>
            <div className="hero__actions">
              <Link to="/cursos"     className="btn btn--primary btn--lg">
                Ver Cursos <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/matriculas" className="btn btn--ghost btn--lg">
                Ver Matrículas
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section section--stats" aria-labelledby="stats-title">
        <div className="container">
          <motion.h2 id="stats-title" className="section__title" {...fadeUp(0, reduced)}>
            Números da Plataforma
          </motion.h2>
          <ul className="stats-grid" role="list">
            {[
              { icon: Users,         value: stats.users,        label: 'Usuários cadastrados' },
              { icon: Building2,     value: stats.institutions, label: 'Instituições parceiras' },
              { icon: BookOpen,      value: stats.courses,      label: 'Cursos disponíveis' },
              { icon: ClipboardList, value: stats.enrollments,  label: 'Matrículas realizadas' },
            ].map((item, i) => (
              <li key={item.label}>
                <Card icon={item.icon} value={item.value} label={item.label} index={i} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="problem-title">
        <div className="container">
          <div className="two-col">
            <motion.div className="two-col__text" {...fadeUp(0, reduced)}>
              <h2 id="problem-title" className="section__title section__title--left">
                Qual problema estamos resolvendo?
              </h2>
              <p className="section__body">
                Milhões de pessoas no Brasil ainda enfrentam barreiras para acessar educação de
                qualidade: falta de informação sobre cursos disponíveis, dificuldade de controle
                de matrículas e ausência de ferramentas para gestão educacional em instituições
                públicas e ONGs.
              </p>
              <p className="section__body">
                Nossa plataforma centraliza o gerenciamento de usuários, instituições, cursos e
                matrículas — tornando a administração educacional mais eficiente e acessível.
              </p>
            </motion.div>

            <motion.ul
              className="problem-list"
              role="list"
              aria-label="Problemas identificados"
              {...fadeUp(0.1, reduced)}
            >
              {PROBLEMS.map((text) => (
                <li key={text} className="problem-item">
                  <XCircle size={18} className="problem-item__icon" aria-hidden="true" />
                  <p>{text}</p>
                </li>
              ))}
            </motion.ul>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="ods-title">
        <div className="container">
          <motion.div className="ods-block" {...fadeUp(0, reduced)}>
            <span className="ods-block__number" aria-label="ODS 4">4</span>
            <div className="ods-block__body">
              <p className="ods-block__badge">ODS 4</p>
              <h2 id="ods-title" className="ods-block__title">Educação de Qualidade</h2>
              <p className="ods-block__desc">
                Garantir educação inclusiva, equitativa e de qualidade, e promover oportunidades de
                aprendizagem ao longo da vida para todos — essa é a meta global que guia cada decisão
                desta plataforma.
              </p>
              <ul className="ods-pillars" role="list" aria-label="Características da educação buscadas pela plataforma">
                {ODS_PILLARS.map(({ label, icon: Icon }) => (
                  <li key={label} className="ods-pillar">
                    <Icon size={15} aria-hidden="true" />
                    <span>{label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="audience-title">
        <div className="container">
          <motion.h2 id="audience-title" className="section__title" {...fadeUp(0, reduced)}>
            Para quem é esta plataforma?
          </motion.h2>
          <ul className="audience-grid" role="list">
            {AUDIENCE.map(({ icon: Icon, title, desc }, i) => (
              <li key={title}>
                <motion.article
                  className="audience-card"
                  aria-labelledby={`audience-${title}`}
                  {...fadeUp(i * 0.1, reduced)}
                  whileHover={!reduced ? { y: -4 } : undefined}
                  transition={{ duration: 0.22, type: 'spring', stiffness: 300 }}
                >
                  <div className="audience-card__icon" aria-hidden="true">
                    <Icon size={26} strokeWidth={1.75} />
                  </div>
                  <h3 id={`audience-${title}`} className="audience-card__title">{title}</h3>
                  <p className="audience-card__desc">{desc}</p>
                </motion.article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="impact-title">
        <div className="container">
          <motion.h2 id="impact-title" className="section__title" {...fadeUp(0, reduced)}>
            O que queremos transformar?
          </motion.h2>
          <ul className="impact-grid" role="list">
            {IMPACT.map(({ icon: Icon, title, desc }, i) => (
              <li key={title}>
                <motion.div className="impact-item" {...fadeUp(i * 0.08, reduced)}>
                  <div className="impact-item__icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="impact-item__title">{title}</h3>
                    <p className="impact-item__desc">{desc}</p>
                  </div>
                </motion.div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cta-section" aria-labelledby="cta-title">
        <div className="container">
          <motion.div className="cta-inner" {...fadeUp(0, reduced)}>
            <h2 id="cta-title" className="cta__title">Comece a usar agora</h2>
            <p className="cta__desc">
              Cadastre sua instituição, crie cursos e conecte alunos à educação de qualidade.
            </p>
            <div className="cta__actions">
              <Link to="/instituicoes" className="btn btn--ghost-white btn--lg">
                Cadastrar Instituição
              </Link>
              <Link to="/cursos" className="btn btn--outline btn--lg cta__btn-outline">
                Criar Curso
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
