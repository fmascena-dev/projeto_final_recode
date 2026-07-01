import { FileSearch } from 'lucide-react';
import './EmptyState.css';

export default function EmptyState({ message = 'Nenhum item encontrado.', action }) {
  return (
    <div className="empty-state" role="status">
      <div className="empty-state__icon" aria-hidden="true">
        <FileSearch size={40} strokeWidth={1.5} />
      </div>
      <p className="empty-state__message">{message}</p>
      {action && <div className="empty-state__action">{action}</div>}
    </div>
  );
}
