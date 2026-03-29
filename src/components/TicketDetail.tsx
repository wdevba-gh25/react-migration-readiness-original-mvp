import { SlotCard } from './SlotCard';
import { useHelpdesk } from '../store/HelpdeskContext';

export function TicketDetail(){
  const { selectedTicket } = useHelpdesk();

  return (
    <SlotCard titleSlot={<h2>Selected care case</h2>}>
      {!selectedTicket ? (
        <p className="muted">Select a case to inspect the clinical-ops detail panel.</p>
      ) : (
        <div className="detail-shell"><div className="detail-grid">
          <div>
            <p>
              <strong>Organization:</strong> {selectedTicket.customer}
            </p>
            <p>
              <strong>Status:</strong> {selectedTicket.status}
            </p>
            <p>
              <strong>Owner:</strong> {selectedTicket.assignee}
            </p>
            <p>
              <strong>Priority:</strong> {selectedTicket.priority}
            </p>
            <p>
              <strong>Updated:</strong> {selectedTicket.updatedMinutesAgo} min ago
            </p>
          </div>
          <div>
            <strong>Clinical operations notes</strong>
            <ul>
              {selectedTicket.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>
        </div></div>
      )}
    </SlotCard>
  );
}
