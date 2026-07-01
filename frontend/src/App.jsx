import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import Users from './pages/Users/Users';
import Institutions from './pages/Institutions/Institutions';
import Courses from './pages/Courses/Courses';
import Enrollments from './pages/Enrollments/Enrollments';

function AnimatedRoutes() {
  const location = useLocation();
  const reduced  = useReducedMotion();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: reduced ? 0 : 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        style={{ display: 'contents' }}
      >
        <Routes location={location}>
          <Route path="/"             element={<Home />} />
          <Route path="/usuarios"    element={<Users />} />
          <Route path="/instituicoes" element={<Institutions />} />
          <Route path="/cursos"      element={<Courses />} />
          <Route path="/matriculas"  element={<Enrollments />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <BrowserRouter>
          <a href="#main-content" className="skip-link">
            Pular para o conteúdo principal
          </a>
          <div className="app">
            <Navbar />
            <main id="main-content" className="main" tabIndex={-1}>
              <AnimatedRoutes />
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </ToastProvider>
    </ThemeProvider>
  );
}
