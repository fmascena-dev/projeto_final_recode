import { Link } from 'react-router-dom';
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
      <div className="footer__inner">
        <div className="footer__brand">
          <span className="footer__icon" aria-hidden="true">🎓</span>
          <div>
            <strong>ODS 4 — Educação de Qualidade</strong>
            <p>Plataforma de gestão educacional alinhada aos Objetivos de Desenvolvimento Sustentável da ONU.</p>
          </div>
        </div>

        <div className="footer__ods">
          <p className="footer__ods-label">Objetivo alinhado</p>
          <p className="footer__ods-title">ODS 4 — Educação de Qualidade</p>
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
        <p>© {new Date().getFullYear()} ODS 4 — Educação de Qualidade. Projeto Final — ReCode Pro.</p>
      </div>
    </footer>
  );
}
