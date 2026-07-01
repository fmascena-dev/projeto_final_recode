import { motion, useReducedMotion } from 'framer-motion';
import EmptyState from '../EmptyState/EmptyState';
import './Table.css';

export default function Table({ columns, rows, emptyMessage = 'Nenhum registro encontrado.', ariaLabel }) {
  const reduced = useReducedMotion();

  return (
    <div className="table-wrapper" role="region" aria-label={ariaLabel}>
      <table className="table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col} className="table__th" scope="col">{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="table__empty-cell">
                <EmptyState message={emptyMessage} />
              </td>
            </tr>
          ) : (
            rows.map((row, i) => (
              <motion.tr
                key={i}
                className="table__row"
                initial={{ opacity: 0, x: reduced ? 0 : -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.22, delay: i * 0.04, ease: 'easeOut' }}
              >
                {row.map((cell, j) => (
                  <td key={j} className="table__td">{cell}</td>
                ))}
              </motion.tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
