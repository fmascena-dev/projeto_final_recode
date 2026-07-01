import { motion, useReducedMotion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import './Button.css';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  disabled = false,
  loading = false,
  onClick,
  className = '',
  'aria-label': ariaLabel,
}) {
  const reduced = useReducedMotion();
  const isDisabled = disabled || loading;

  return (
    <motion.button
      type={type}
      disabled={isDisabled}
      onClick={onClick}
      className={`btn btn--${variant} btn--${size} ${className}`}
      aria-label={ariaLabel}
      aria-disabled={isDisabled || undefined}
      aria-busy={loading || undefined}
      whileHover={!isDisabled && !reduced ? { scale: 1.02 } : undefined}
      whileTap={!isDisabled && !reduced ? { scale: 0.97 } : undefined}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
    >
      {loading && (
        <Loader2 size={14} className="btn__spinner" aria-hidden="true" />
      )}
      {children}
    </motion.button>
  );
}
