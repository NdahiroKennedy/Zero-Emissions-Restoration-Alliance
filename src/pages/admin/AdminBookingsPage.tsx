import React, { useEffect, useState } from 'react';
import { CalendarCheck } from 'lucide-react';
import StatusControls from '../../components/admin/StatusControls';
import { subscribeToBookings, updateBookingStatus } from '../../lib/adminData';
import type { Booking, SubmissionStatus } from '../../types';

const formatDate = (value: string) => {
  if (!value) return '—';
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? value : d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
};

const AdminBookingsPage: React.FC = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => subscribeToBookings(setBookings), []);

  const handleStatusChange = async (id: string, status: SubmissionStatus) => {
    setUpdatingId(id);
    try {
      await updateBookingStatus(id, status);
    } catch (err) {
      console.error('Failed to update booking status', err);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div id="admin-bookings-page" className="flex flex-col gap-8">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-none bg-charcoal-dark border border-muted-green flex items-center justify-center text-sage">
          <CalendarCheck className="w-4 h-4" />
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-sage">Get Involved</span>
          <h1 className="font-serif text-2xl font-bold text-soft-beige">Tour Bookings</h1>
        </div>
      </div>

      <div className="bg-forest border border-muted-green rounded-none overflow-hidden">
        {bookings.length === 0 ? (
          <div className="text-xs text-soft-beige/50 font-light py-16 text-center">No tour bookings yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-muted-green text-left text-[10px] uppercase tracking-widest text-sage">
                  <th className="px-6 py-4 font-bold">Traveler</th>
                  <th className="px-6 py-4 font-bold">Journey</th>
                  <th className="px-6 py-4 font-bold">Requested Guide</th>
                  <th className="px-6 py-4 font-bold">Departure</th>
                  <th className="px-6 py-4 font-bold">Contact</th>
                  <th className="px-6 py-4 font-bold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-muted-green/30">
                {bookings.map((b) => (
                  <tr id={`booking-row-${b.id}`} key={b.id}>
                    <td className="px-6 py-4 font-bold text-soft-beige whitespace-nowrap">{b.name}</td>
                    <td className="px-6 py-4 text-soft-beige/80">
                      {b.tourTitle}
                      {b.packageId && (
                        <span className="block text-[10px] uppercase tracking-widest text-sage mt-0.5">
                          Tourism package{b.travelers ? ` · ${b.travelers} traveler${b.travelers === 1 ? '' : 's'}` : ''}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-soft-beige/80 whitespace-nowrap">
                      {b.guideName ?? <span className="text-soft-beige/40 italic">No preference</span>}
                    </td>
                    <td className="px-6 py-4 font-mono text-soft-beige/80 whitespace-nowrap">{formatDate(b.bookingDate)}</td>
                    <td className="px-6 py-4">
                      <a href={`mailto:${b.email}`} className="text-sand hover:text-soft-beige transition-colors">{b.email}</a>
                    </td>
                    <td className="px-6 py-4">
                      <StatusControls
                        id={`booking-status-${b.id}`}
                        status={b.status}
                        disabled={updatingId === b.id}
                        onChange={(status) => handleStatusChange(b.id, status)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminBookingsPage;
