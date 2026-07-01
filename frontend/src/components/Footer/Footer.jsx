import { Link } from 'react-router-dom';
import { GraduationCap, Globe } from 'lucide-react';
import './Footer.css';

const NAV_LINKS = [
  { to: '/',             label: 'Início' },
  { to: '/usuarios',    label: 'Usuários' },
  { to: '/instituicoes', label: 'Instituições' },
  { to: '/cursos',      label: 'Cursos' },
  { to: '/matriculas',  label: 'Matrículas' },
];

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__inner container">

        <div className="footer__brand">
          <div className="footer__brand-logo" aria-hidden="true">
            <GraduationCap size={20} strokeWidth={2.5} />
          </div>
          <div>
            <strong className="footer__brand-name">ODS<span>4</span></strong>
            <p className="footer__brand-desc">
              Plataforma de gestão educacional alinhada aos Objetivos de Desenvolvimento Sustentável da ONU.
            </p>
          </div>
        </div>

        <div className="footer__ods">
          <div className="footer__ods-badge" aria-label="Objetivo de Desenvolvimento Sustentável número 4">
            <Globe size={12} aria-hidden="true" />
            ODS 4
          </div>
          <p className="footer__ods-title">Educação de Qualidade</p>
          <p className="footer__ods-desc">
            Garantir educação inclusiva, equitativa e de qualidade, e promover oportunidades de
            aprendizagem ao longo da vida para todos.
          </p>
        </div>

        <nav className="footer__links" aria-label="Links de navegação do rodapé">
          <p className="footer__links-title">Navegação</p>
          <ul role="list">
            {NAV_LINKS.map(({ to, label }) => (
              <li key={to}>
                <Link to={to}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <p>© {new Date().getFullYear()} ODS 4 — Educação de Qualidade · Projeto Final ReCode Pro</p>
        </div>
      </div>
    </footer>
  );
}
