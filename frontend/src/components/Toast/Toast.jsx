import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, X, AlertTriangle } from 'lucide-react';
import './Toast.css';

const ICONS = {
  success: <CheckCircle2 size={18} aria-hidden="true" />,
  danger:  <AlertCircle  size={18} aria-hidden="true" />,
  warning: <AlertTriangle size={18} aria-hidden="true" />,
  info:    <Info         size={18} aria-hidden="true" />,
};

export default function Toast({ toasts, onRemove }) {
  return (
    <div className="toast-region" aria-live="polite" aria-atomic="false">
      <AnimatePresence>
        {toasts.map(({ id, message, type = 'info' }) => (
          <motion.div
            key={id}
            className={`toast toast--${type}`}
            role="status"
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0,  scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.95 }}
            transition={{ duration: 0.22, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <span className="toast__icon">{ICONS[type]}</span>
            <span className="toast__message">{message}</span>
            <button
              className="toast__close"
              onClick={() => onRemove(id)}
              aria-label="Fechar notificação"
            >
              <X size={14} aria-hidden="true" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
