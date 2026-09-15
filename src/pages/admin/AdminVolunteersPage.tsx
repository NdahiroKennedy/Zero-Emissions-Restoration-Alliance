import React, { useEffect, useState } from 'react';
import { HeartHandshake } from 'lucide-react';
import StatusControls from '../../components/admin/StatusControls';
import { subscribeToVolunteers, updateVolunteerStatus } from '../../lib/adminData';
import type { SubmissionStatus, VolunteerApplication } from '../../types';

const AdminVolunteersPage: React.FC = () => {
  const [volunteers, setVolunteers] = useState<VolunteerApplication[]>([]);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => subscribeToVolunteers(setVolunteers), []);

  const handleStatusChange = async (id: string, status: SubmissionStatus) => {
    setUpdatingId(id);
    try {
      await updateVolunteerStatus(id, status);
    } catch (err) {
      console.error('Failed to update volunteer status', err);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div id="admin-volunteers-page" className="flex flex-col gap-8">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-none bg-charcoal-dark border border-muted-green flex items-center justify-center text-sage">
          <HeartHandshake className="w-4 h-4" />
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-sage">Get Involved</span>
          <h1 className="font-serif text-2xl font-bold text-soft-beige">Volunteer Applications</h1>
        </div>
      </div>

      {volunteers.length === 0 ? (
        <div className="bg-forest border border-muted-green rounded-none text-xs text-soft-beige/50 font-light py-16 text-center">
          No volunteer applications yet.
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {volunteers.map((v) => (
            <div id={`volunteer-card-${v.id}`} key={v.id} className="bg-forest border border-muted-green rounded-none p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-bold text-soft-beige text-sm">{v.name}</h3>
                  <span className="text-[9px] uppercase font-bold tracking-widest text-soft-beige bg-charcoal-dark border border-muted-green px-2 py-0.5">
                    {v.skillField}
                  </span>
                </div>
                <a href={`mailto:${v.email}`} className="text-xs text-sand hover:text-soft-beige transition-colors block mt-1">{v.email}</a>
                <p className="text-xs text-soft-beige/70 leading-relaxed font-light mt-3 max-w-2xl">{v.bio}</p>
              </div>
              <div className="shrink-0">
                <StatusControls
                  id={`volunteer-status-${v.id}`}
                  status={v.status}
                  disabled={updatingId === v.id}
                  onChange={(status) => handleStatusChange(v.id, status)}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminVolunteersPage;
