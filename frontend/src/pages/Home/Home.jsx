import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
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

const ODS_PILLARS = ['Inclusiva', 'Equitativa', 'De qualidade', 'Contínua'];

const AUDIENCE = [
  {
    icon: '🧑‍🎓',
    title: 'Alunos',
    desc: 'Estudantes em busca de cursos que ampliem suas competências e abram novas oportunidades profissionais e sociais.',
  },
  {
    icon: '👩‍🏫',
    title: 'Professores',
    desc: 'Educadores que desejam cadastrar e gerir seus cursos, acompanhar o progresso dos alunos e ampliar seu alcance.',
  },
  {
    icon: '🏫',
    title: 'Instituições',
    desc: 'Escolas públicas, privadas e ONGs que precisam de uma ferramenta acessível para centralizar sua oferta educacional.',
  },
];

const IMPACT = [
  { icon: '📈', title: 'Acesso à educação',     desc: 'Ampliar o alcance de cursos e programas educacionais para comunidades vulneráveis.' },
  { icon: '🤝', title: 'Inclusão digital',       desc: 'Facilitar o acesso de instituições públicas a ferramentas modernas de gestão.' },
  { icon: '🌱', title: 'Desenvolvimento social', desc: 'Fomentar o aprendizado contínuo como motor de transformação social e econômica.' },
  { icon: '📊', title: 'Gestão com dados',       desc: 'Oferecer visibilidade do progresso dos alunos para decisões educacionais melhores.' },
];

export default function Home() {
  const [stats, setStats] = useState({ users: 0, courses: 0, institutions: 0, enrollments: 0 });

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

      {/* ── Hero ── */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__content">
          <span className="hero__badge" tabIndex={0}>
            ONU — Objetivo de Desenvolvimento Sustentável nº 4
          </span>
          <h1 id="hero-title" className="hero__title" tabIndex={0}>
            Educação de Qualidade para Todos
          </h1>
          <p className="hero__desc" tabIndex={0}>
            Plataforma de gestão educacional alinhada ao ODS 4 da ONU. Conectamos alunos, professores
            e instituições para democratizar o acesso a uma educação inclusiva e de qualidade.
          </p>
          <div className="hero__actions">
            <Link to="/cursos"     className="btn btn--primary btn--lg">Ver Cursos</Link>
            <Link to="/matriculas" className="btn btn--ghost btn--lg">Ver Matrículas</Link>
          </div>
        </div>
        <div className="hero__visual" aria-hidden="true">
          <div className="hero__circle">🎓</div>
        </div>
      </section>

      {/* ── Números da Plataforma ── */}
      <section className="section" aria-labelledby="stats-title">
        <div className="container">
          <h2 id="stats-title" className="section__title" tabIndex={0}>
            Números da Plataforma
          </h2>
          <ul className="stats-grid" role="list">
            <li><Card icon="👤" value={stats.users}        label="Usuários cadastrados" /></li>
            <li><Card icon="🏫" value={stats.institutions} label="Instituições parceiras" /></li>
            <li><Card icon="📚" value={stats.courses}      label="Cursos disponíveis" /></li>
            <li><Card icon="📝" value={stats.enrollments}  label="Matrículas realizadas" /></li>
          </ul>
        </div>
      </section>

      {/* ── O Problema ── */}
      <section className="section section--alt" aria-labelledby="problem-title">
        <div className="container">
          <div className="two-col">
            <div className="two-col__text">
              <h2 id="problem-title" className="section__title section__title--left" tabIndex={0}>
                Qual problema estamos resolvendo?
              </h2>
              <p tabIndex={0}>
                Milhões de pessoas no Brasil ainda enfrentam barreiras para acessar educação de
                qualidade: falta de informação sobre cursos disponíveis, dificuldade de controle
                de matrículas e ausência de ferramentas para gestão educacional em instituições
                públicas e ONGs.
              </p>
              <p tabIndex={0}>
                Nossa plataforma centraliza o gerenciamento de usuários, instituições, cursos e
                matrículas — tornando a administração educacional mais eficiente e acessível.
              </p>
            </div>
            <ul className="two-col__cards" role="list" aria-label="Problemas identificados">
              {PROBLEMS.map((text) => (
                <li key={text} className="problem-card" tabIndex={0}>
                  <span aria-hidden="true">❌</span>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── ODS 4 ── */}
      <section className="section" aria-labelledby="ods-title">
        <div className="container">
          <div className="ods-block">
            <p className="ods-block__badge" aria-label="ODS número 4" tabIndex={0}>ODS 4</p>
            <h2 id="ods-title" className="ods-block__title" tabIndex={0}>
              Educação de Qualidade
            </h2>
            <p className="ods-block__desc" tabIndex={0}>
              Garantir educação inclusiva, equitativa e de qualidade, e promover oportunidades de
              aprendizagem ao longo da vida para todos — essa é a meta global que guia cada decisão
              desta plataforma.
            </p>
            <ul className="ods-block__pillars" role="list" aria-label="Características da educação buscadas pela plataforma">
              {ODS_PILLARS.map((label) => (
                <li key={label} className="ods-pillar" tabIndex={0}>
                  <span aria-hidden="true">✅</span>
                  <strong>{label}</strong>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Público-Alvo ── */}
      <section className="section section--alt" aria-labelledby="audience-title">
        <div className="container">
          <h2 id="audience-title" className="section__title" tabIndex={0}>
            Para quem é esta plataforma?
          </h2>
          <ul className="audience-grid" role="list">
            {AUDIENCE.map((a) => (
              <li key={a.title}>
                <article
                  className="audience-card"
                  aria-labelledby={`audience-${a.title}`}
                  tabIndex={0}
                >
                  <div className="audience-card__icon" aria-hidden="true">{a.icon}</div>
                  <h3 id={`audience-${a.title}`} className="audience-card__title">{a.title}</h3>
                  <p className="audience-card__desc">{a.desc}</p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Impacto Esperado ── */}
      <section className="section" aria-labelledby="impact-title">
        <div className="container">
          <h2 id="impact-title" className="section__title" tabIndex={0}>
            O que queremos transformar?
          </h2>
          <ul className="impact-grid" role="list">
            {IMPACT.map((item) => (
              <li key={item.title} className="impact-item" tabIndex={0}>
                <span className="impact-item__icon" aria-hidden="true">{item.icon}</span>
                <div>
                  <h3 className="impact-item__title">{item.title}</h3>
                  <p className="impact-item__desc">{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta" aria-labelledby="cta-title">
        <div className="container">
          <h2 id="cta-title" className="cta__title" tabIndex={0}>Comece a usar agora</h2>
          <p className="cta__desc" tabIndex={0}>
            Cadastre sua instituição, crie cursos e conecte alunos à educação de qualidade.
          </p>
          <div className="cta__actions">
            <Link to="/instituicoes" className="btn btn--primary btn--lg">Cadastrar Instituição</Link>
            <Link to="/cursos"       className="btn btn--ghost btn--lg">Criar Curso</Link>
          </div>
        </div>
      </section>

    </div>
  );
}
