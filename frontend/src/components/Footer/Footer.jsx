import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <span className="footer__icon">🎓</span>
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

        <div className="footer__links">
          <p className="footer__links-title">Navegação</p>
          <ul>
            <li><a href="/">Início</a></li>
            <li><a href="/usuarios">Usuários</a></li>
            <li><a href="/instituicoes">Instituições</a></li>
            <li><a href="/cursos">Cursos</a></li>
            <li><a href="/matriculas">Matrículas</a></li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© {new Date().getFullYear()} ODS 4 — Educação de Qualidade. Projeto Final — ReCode Pro.</p>
      </div>
    </footer>
  );
}
