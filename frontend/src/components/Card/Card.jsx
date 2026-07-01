import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useCountUp } from '../../hooks/useCountUp';
import './Card.css';

export default function Card({ icon: Icon, value = 0, label, index = 0 }) {
  const reduced = useReducedMotion();
  const [inView, setInView] = useState(false);
  const count = useCountUp(value, { enabled: inView && !reduced, duration: 1200 });

  return (
    <motion.div
      className="card"
      aria-label={`${label}: ${value}`}
      initial={{ opacity: 0, y: reduced ? 0 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
      onAnimationComplete={() => setInView(true)}
      whileHover={!reduced ? { y: -4, boxShadow: '0 12px 32px rgba(15,32,68,0.12)' } : undefined}
    >
      {Icon && (
        <div className="card__icon" aria-hidden="true">
          <Icon size={28} strokeWidth={1.75} />
        </div>
      )}
      <div className="card__value" aria-hidden="true">
        {inView ? count : 0}
      </div>
      <div className="card__label">{label}</div>
    </motion.div>
  );
}
