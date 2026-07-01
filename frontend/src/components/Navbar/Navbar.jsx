import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { GraduationCap, Moon, Sun, Menu, X, Users, Building2, BookOpen, ClipboardList, Home } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import './Navbar.css';

const NAV_LINKS = [
  { to: '/',             label: 'Início',       icon: Home },
  { to: '/usuarios',    label: 'Usuários',     icon: Users },
  { to: '/instituicoes', label: 'Instituições', icon: Building2 },
  { to: '/cursos',      label: 'Cursos',       icon: BookOpen },
  { to: '/matriculas',  label: 'Matrículas',   icon: ClipboardList },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} aria-label="Navegação principal">
      <div className="navbar__inner">

        <NavLink to="/" className="navbar__brand" aria-label="ODS4 — Página inicial">
          <GraduationCap size={22} className="navbar__brand-icon" aria-hidden="true" strokeWidth={2.5} />
          <span className="navbar__brand-text">ODS<strong>4</strong></span>
        </NavLink>

        <ul id="navbar-menu" className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`} role="list">
          {NAV_LINKS.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                <Icon size={16} aria-hidden="true" strokeWidth={2} />
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="navbar__controls">
          <button
            className="navbar__theme"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Ativar modo escuro' : 'Ativar modo claro'}
          >
            {theme === 'light'
              ? <Moon size={17} aria-hidden="true" strokeWidth={2} />
              : <Sun  size={17} aria-hidden="true" strokeWidth={2} />}
          </button>

          <button
            className={`navbar__hamburger ${menuOpen ? 'navbar__hamburger--open' : ''}`}
            onClick={() => setMenuOpen(o => !o)}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-controls="navbar-menu"
          >
            {menuOpen
              ? <X    size={20} aria-hidden="true" />
              : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="navbar__backdrop" aria-hidden="true" onClick={() => setMenuOpen(false)} />
      )}
    </nav>
  );
}
