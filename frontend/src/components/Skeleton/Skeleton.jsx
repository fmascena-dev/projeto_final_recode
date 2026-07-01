import './Skeleton.css';

export default function Skeleton({ rows = 4, cols = 4 }) {
  return (
    <div className="skeleton-wrap" role="status" aria-label="Carregando conteúdo...">
      <span className="sr-only">Carregando...</span>
      <div className="skeleton-table">
        {Array.from({ length: rows }).map((_, r) => (
          <div key={r} className="skeleton-row">
            {Array.from({ length: cols }).map((_, c) => (
              <div key={c} className="skeleton-cell">
                <div className="skeleton-bar" style={{ width: c === 0 ? '70%' : c === cols - 1 ? '40%' : '55%' }} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
