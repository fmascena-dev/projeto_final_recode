import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../../components/Card/Card';
import * as usersApi from '../../api/usersApi';
import * as coursesApi from '../../api/coursesApi';
import * as institutionsApi from '../../api/institutionsApi';
import * as enrollmentsApi from '../../api/enrollmentsApi';
import './Home.css';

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
      <section className="hero">
        <div className="hero__content">
          <span className="hero__badge">ONU — Objetivo de Desenvolvimento Sustentável nº 4</span>
          <h1 className="hero__title">Educação de Qualidade<br />para Todos</h1>
          <p className="hero__desc">
            Plataforma de gestão educacional alinhada ao ODS 4 da ONU. Conectamos alunos, professores
            e instituições para democratizar o acesso a uma educação inclusiva e de qualidade.
          </p>
          <div className="hero__actions">
            <Link to="/cursos" className="btn btn--primary btn--lg">Ver Cursos</Link>
            <Link to="/matriculas" className="btn btn--ghost btn--lg">Ver Matrículas</Link>
          </div>
        </div>
        <div className="hero__visual" aria-hidden="true">
          <div className="hero__circle">🎓</div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section__title">Números da Plataforma</h2>
          <div className="stats-grid">
            <Card icon="👤" value={stats.users}        label="Usuários cadastrados" />
            <Card icon="🏫" value={stats.institutions} label="Instituições parceiras" />
            <Card icon="📚" value={stats.courses}      label="Cursos disponíveis" />
            <Card icon="📝" value={stats.enrollments}  label="Matrículas realizadas" />
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="two-col">
            <div className="two-col__text">
              <span className="section__tag">O Problema</span>
              <h2 className="section__title section__title--left">Qual problema estamos resolvendo?</h2>
              <p>
                Milhões de pessoas no Brasil ainda enfrentam barreiras para acessar educação de
                qualidade: falta de informação sobre cursos disponíveis, dificuldade de controle
                de matrículas e ausência de ferramentas para gestão educacional em instituições
                públicas e ONGs.
              </p>
              <p>
                Nossa plataforma centraliza o gerenciamento de usuários, instituições, cursos e
                matrículas — tornando a administração educacional mais eficiente e acessível.
              </p>
            </div>
            <div className="two-col__cards">
              {[
                { icon: '❌', text: 'Falta de visibilidade sobre cursos e vagas disponíveis' },
                { icon: '❌', text: 'Processos manuais e descentralizados de matrícula' },
                { icon: '❌', text: 'Sem controle de progresso e conclusão dos alunos' },
              ].map((item) => (
                <div key={item.text} className="problem-card">
                  <span>{item.icon}</span>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="ods-block">
            <div className="ods-block__badge">ODS 4</div>
            <h2 className="ods-block__title">Educação de Qualidade</h2>
            <p className="ods-block__desc">
              Garantir educação inclusiva, equitativa e de qualidade, e promover oportunidades de
              aprendizagem ao longo da vida para todos — essa é a meta global que guia cada decisão
              desta plataforma.
            </p>
            <div className="ods-block__pillars">
              {[
                { icon: '✅', label: 'Inclusiva' },
                { icon: '✅', label: 'Equitativa' },
                { icon: '✅', label: 'De qualidade' },
                { icon: '✅', label: 'Contínua' },
              ].map((p) => (
                <div key={p.label} className="ods-pillar">
                  <span>{p.icon}</span>
                  <strong>{p.label}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <span className="section__tag">Público-Alvo</span>
          <h2 className="section__title">Para quem é esta plataforma?</h2>
          <div className="audience-grid">
            {[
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
            ].map((a) => (
              <div key={a.title} className="audience-card">
                <div className="audience-card__icon">{a.icon}</div>
                <h3 className="audience-card__title">{a.title}</h3>
                <p className="audience-card__desc">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="section__tag">Impacto Esperado</span>
          <h2 className="section__title">O que queremos transformar?</h2>
          <div className="impact-grid">
            {[
              { icon: '📈', title: 'Acesso à educação',       desc: 'Ampliar o alcance de cursos e programas educacionais para comunidades vulneráveis.' },
              { icon: '🤝', title: 'Inclusão digital',        desc: 'Facilitar o acesso de instituições públicas a ferramentas modernas de gestão.' },
              { icon: '🌱', title: 'Desenvolvimento social',  desc: 'Fomentar o aprendizado contínuo como motor de transformação social e econômica.' },
              { icon: '📊', title: 'Gestão com dados',        desc: 'Oferecer visibilidade do progresso dos alunos para decisões educacionais melhores.' },
            ].map((item) => (
              <div key={item.title} className="impact-item">
                <span className="impact-item__icon">{item.icon}</span>
                <div>
                  <h4 className="impact-item__title">{item.title}</h4>
                  <p className="impact-item__desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <h2 className="cta__title">Comece a usar agora</h2>
          <p className="cta__desc">Cadastre sua instituição, crie cursos e conecte alunos à educação de qualidade.</p>
          <div className="cta__actions">
            <Link to="/instituicoes" className="btn btn--primary btn--lg">Cadastrar Instituição</Link>
            <Link to="/cursos"       className="btn btn--ghost btn--lg">Criar Curso</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
