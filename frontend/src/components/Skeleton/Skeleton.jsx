import './Skeleton.css';

const BAR_WIDTHS = ['72%', '62%', '55%', '68%', '58%', '65%', '52%'];

export default function Skeleton({ rows = 6, cols = 6 }) {
  return (
    <div className="skeleton-wrap" role="status" aria-label="Carregando conteúdo...">
      <span className="sr-only">Carregando...</span>
      <div className="skeleton-table">
        {Array.from({ length: rows }).map((_, r) => (
          <div
            key={r}
            className="skeleton-row"
            style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}
          >
            {Array.from({ length: cols }).map((_, c) => (
              <div key={c} className="skeleton-cell">
                <div className="skeleton-bar" style={{ width: BAR_WIDTHS[c % BAR_WIDTHS.length] }} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
