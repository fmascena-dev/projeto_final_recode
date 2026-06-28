import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import './Navbar.css';

const NAV_LINKS = [
  { to: '/',             label: 'Início' },
  { to: '/usuarios',    label: 'Usuários' },
  { to: '/instituicoes', label: 'Instituições' },
  { to: '/cursos',      label: 'Cursos' },
  { to: '/matriculas',  label: 'Matrículas' },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <nav className="navbar" aria-label="Navegação principal">
      <div className="navbar__inner">
        <NavLink to="/" className="navbar__brand" aria-label="ODS4 — Página inicial">
          <span className="navbar__brand-icon" aria-hidden="true">🎓</span>
          <span className="navbar__brand-text">ODS<strong>4</strong></span>
        </NavLink>

        <button
          className={`navbar__hamburger ${menuOpen ? 'navbar__hamburger--open' : ''}`}
          onClick={() => setMenuOpen(o => !o)}
          aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          aria-expanded={menuOpen}
          aria-controls="navbar-menu"
        >
          <span aria-hidden="true" /><span aria-hidden="true" /><span aria-hidden="true" />
        </button>

        <ul
          id="navbar-menu"
          className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}
          role="list"
        >
          {NAV_LINKS.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                onClick={() => setMenuOpen(false)}
                aria-current={undefined}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <button
          className="navbar__theme"
          onClick={toggleTheme}
          aria-label={theme === 'light' ? 'Ativar modo escuro' : 'Ativar modo claro'}
        >
          <span aria-hidden="true">{theme === 'light' ? '🌙' : '☀️'}</span>
        </button>
      </div>
    </nav>
  );
}
