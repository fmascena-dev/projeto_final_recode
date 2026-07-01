import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import './Modal.css';

const FOCUSABLE = 'button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';

export default function Modal({ isOpen, onClose, title, children, maxWidth = 520 }) {
  const modalRef   = useRef(null);
  const triggerRef = useRef(null);
  const onCloseRef = useRef(onClose);
  const reduced    = useReducedMotion();

  useEffect(() => { onCloseRef.current = onClose; });

  useEffect(() => {
    if (!isOpen) return;
    triggerRef.current = document.activeElement;
    document.body.style.overflow = 'hidden';
    const focusable = modalRef.current?.querySelectorAll(FOCUSABLE);
    focusable?.[0]?.focus();
    return () => {
      document.body.style.overflow = '';
      triggerRef.current?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') { onCloseRef.current(); return; }
      if (e.key !== 'Tab') return;
      const els = [...(modalRef.current?.querySelectorAll(FOCUSABLE) ?? [])];
      if (!els.length) return;
      const first = els[0];
      const last  = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen]);

  const overlayVariants = {
    hidden:  { opacity: 0 },
    visible: { opacity: 1 },
    exit:    { opacity: 0 },
  };

  const panelVariants = {
    hidden:  { opacity: 0, scale: reduced ? 1 : 0.95, y: reduced ? 0 : 12 },
    visible: { opacity: 1, scale: 1, y: 0 },
    exit:    { opacity: 0, scale: reduced ? 1 : 0.96, y: reduced ? 0 : 8 },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-overlay"
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          transition={{ duration: 0.18 }}
          onClick={onClose}
          role="presentation"
          aria-hidden="true"
        >
          <motion.div
            className="modal"
            style={{ maxWidth }}
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.22, ease: [0.25, 0.46, 0.45, 0.94] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            ref={modalRef}
            aria-hidden="false"
          >
            <div className="modal__header">
              <h2 id="modal-title" className="modal__title">{title}</h2>
              <button className="modal__close" onClick={onClose} aria-label="Fechar modal">
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <div className="modal__body">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
