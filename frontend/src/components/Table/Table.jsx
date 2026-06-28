import './Table.css';

export default function Table({ columns, rows, emptyMessage = 'Nenhum registro encontrado.', ariaLabel }) {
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
              <td className="table__empty" colSpan={columns.length}>{emptyMessage}</td>
            </tr>
          ) : (
            rows.map((row, i) => (
              <tr key={i} className="table__row">
                {row.map((cell, j) => (
                  <td key={j} className="table__td">{cell}</td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
