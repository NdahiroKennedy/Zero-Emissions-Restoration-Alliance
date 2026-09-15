import React from 'react';
import { Check, X, RotateCcw } from 'lucide-react';
import type { SubmissionStatus } from '../../types';

interface StatusControlsProps {
  id: string;
  status: SubmissionStatus;
  onChange: (status: SubmissionStatus) => void;
  disabled?: boolean;
}

const STATUS_STYLES: Record<SubmissionStatus, string> = {
  pending: 'text-sand border-sand/40 bg-sand/5',
  confirmed: 'text-sage border-sage/40 bg-sage/5',
  declined: 'text-terracotta border-terracotta/40 bg-terracotta/5',
};

// Shared status pill + quick actions used by both the bookings and
// volunteers admin tables so the two stay visually and behaviorally in sync.
const StatusControls: React.FC<StatusControlsProps> = ({ id, status, onChange, disabled }) => (
  <div id={id} className="flex items-center gap-2 flex-wrap">
    <span className={`text-[9px] uppercase font-bold tracking-widest border px-2 py-1 ${STATUS_STYLES[status]}`}>
      {status}
    </span>
    {status !== 'confirmed' && (
      <button
        type="button"
        disabled={disabled}
        onClick={() => onChange('confirmed')}
        title="Mark confirmed"
        className="p-1.5 border border-muted-green text-sage hover:border-sage transition-colors disabled:opacity-40"
      >
        <Check className="w-3.5 h-3.5" />
      </button>
    )}
    {status !== 'declined' && (
      <button
        type="button"
        disabled={disabled}
        onClick={() => onChange('declined')}
        title="Decline"
        className="p-1.5 border border-muted-green text-terracotta hover:border-terracotta transition-colors disabled:opacity-40"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    )}
    {status !== 'pending' && (
      <button
        type="button"
        disabled={disabled}
        onClick={() => onChange('pending')}
        title="Reset to pending"
        className="p-1.5 border border-muted-green text-soft-beige/70 hover:border-sand hover:text-sand transition-colors disabled:opacity-40"
      >
        <RotateCcw className="w-3.5 h-3.5" />
      </button>
    )}
  </div>
);

export default StatusControls;
