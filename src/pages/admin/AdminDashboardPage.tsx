import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, HeartHandshake, Gauge, TreePine, ArrowRight } from 'lucide-react';
import StatTile from '../../components/admin/StatTile';
import HorizontalBarList from '../../components/admin/HorizontalBarList';
import { subscribeToBookings, subscribeToScoreAttempts, subscribeToVolunteers } from '../../lib/adminData';
import type { Booking, ScoreAttempt, VolunteerApplication } from '../../types';

const DURATION_LABELS: Record<string, string> = {
  short: 'Short-haul',
  medium: 'Medium-haul',
  long: 'Long-haul',
};

const CLASS_LABELS: Record<string, string> = {
  economy: 'Economy',
  business: 'Premium/Business',
};

const AdminDashboardPage: React.FC = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [volunteers, setVolunteers] = useState<VolunteerApplication[]>([]);
  const [scores, setScores] = useState<ScoreAttempt[]>([]);

  useEffect(() => {
    const unsubs = [
      subscribeToBookings(setBookings),
      subscribeToVolunteers(setVolunteers),
      subscribeToScoreAttempts(setScores),
    ];
    return () => unsubs.forEach((u) => u());
  }, []);

  const pendingBookings = bookings.filter((b) => b.status === 'pending').length;
  const pendingVolunteers = volunteers.filter((v) => v.status === 'pending').length;

  const totalEstimatedTrees = useMemo(() => scores.reduce((sum, s) => sum + s.treesNeeded, 0), [scores]);
  const totalEstimatedCo2 = useMemo(() => scores.reduce((sum, s) => sum + s.calculatedCo2, 0), [scores]);

  const durationBreakdown = useMemo(() => {
    const counts: Record<string, number> = { short: 0, medium: 0, long: 0 };
    scores.forEach((s) => { counts[s.flightDuration] = (counts[s.flightDuration] ?? 0) + 1; });
    return Object.entries(counts).map(([key, value]) => ({ label: DURATION_LABELS[key] ?? key, value }));
  }, [scores]);

  const classBreakdown = useMemo(() => {
    const counts: Record<string, number> = { economy: 0, business: 0 };
    scores.forEach((s) => { counts[s.travelClass] = (counts[s.travelClass] ?? 0) + 1; });
    return Object.entries(counts).map(([key, value]) => ({ label: CLASS_LABELS[key] ?? key, value }));
  }, [scores]);

  return (
    <div id="admin-dashboard-page" className="flex flex-col gap-10">
      <div>
        <span className="text-[10px] uppercase font-bold tracking-widest text-sage">Overview</span>
        <h1 className="font-serif text-3xl font-bold text-soft-beige mt-1">Admin Dashboard</h1>
        <p className="text-xs text-soft-beige/60 mt-2 font-light max-w-2xl">
          Live activity across tour bookings, volunteer applications, and anonymous carbon-calculator usage.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatTile id="stat-total-bookings" icon={CalendarCheck} label="Tour Bookings" value={String(bookings.length)} desc={`${pendingBookings} awaiting review`} />
        <StatTile id="stat-total-volunteers" icon={HeartHandshake} label="Volunteer Applications" value={String(volunteers.length)} desc={`${pendingVolunteers} awaiting review`} />
        <StatTile id="stat-total-scores" icon={Gauge} label="Calculator Attempts" value={String(scores.length)} desc="Anonymous, no personal data" />
        <StatTile id="stat-estimated-trees" icon={TreePine} label="Trees Estimated Overall" value={totalEstimatedTrees.toLocaleString()} desc={`~${totalEstimatedCo2.toFixed(1)}t CO2 modeled`} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-forest border border-muted-green rounded-none p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-serif text-lg font-bold text-soft-beige">Flight Scale of Attempts</h3>
            <Link to="/admin/scores" className="text-[10px] uppercase font-bold tracking-widest text-sand hover:text-soft-beige flex items-center gap-1">
              Details <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <HorizontalBarList id="duration-bar-chart" data={durationBreakdown} />
        </div>

        <div className="bg-forest border border-muted-green rounded-none p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-serif text-lg font-bold text-soft-beige">Sitting Class of Attempts</h3>
            <Link to="/admin/scores" className="text-[10px] uppercase font-bold tracking-widest text-sand hover:text-soft-beige flex items-center gap-1">
              Details <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <HorizontalBarList id="class-bar-chart" data={classBreakdown} color="bg-terracotta" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-forest border border-muted-green rounded-none p-6 sm:p-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-serif text-lg font-bold text-soft-beige">Recent Bookings</h3>
            <Link to="/admin/bookings" className="text-[10px] uppercase font-bold tracking-widest text-sand hover:text-soft-beige flex items-center gap-1">
              View All <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <RecentList
            emptyLabel="No bookings yet"
            rows={bookings.slice(0, 5).map((b) => ({ id: b.id, title: b.tourTitle, sub: b.name, status: b.status }))}
          />
        </div>

        <div className="bg-forest border border-muted-green rounded-none p-6 sm:p-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-serif text-lg font-bold text-soft-beige">Recent Volunteers</h3>
            <Link to="/admin/volunteers" className="text-[10px] uppercase font-bold tracking-widest text-sand hover:text-soft-beige flex items-center gap-1">
              View All <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <RecentList
            emptyLabel="No volunteer applications yet"
            rows={volunteers.slice(0, 5).map((v) => ({ id: v.id, title: v.skillField, sub: v.name, status: v.status }))}
          />
        </div>
      </div>
    </div>
  );
};

const STATUS_STYLES: Record<string, string> = {
  pending: 'text-sand border-sand/40',
  confirmed: 'text-sage border-sage/40',
  declined: 'text-terracotta border-terracotta/40',
};

const RecentList: React.FC<{ rows: { id: string; title: string; sub: string; status: string }[]; emptyLabel: string }> = ({ rows, emptyLabel }) => {
  if (rows.length === 0) {
    return <div className="text-xs text-soft-beige/50 font-light py-6 text-center border border-dashed border-muted-green">{emptyLabel}</div>;
  }
  return (
    <ul className="flex flex-col divide-y divide-muted-green/30">
      {rows.map((row) => (
        <li key={row.id} className="flex items-center justify-between gap-3 py-3">
          <div className="min-w-0">
            <p className="text-xs font-bold text-soft-beige truncate">{row.title}</p>
            <p className="text-[11px] text-soft-beige/60 truncate">{row.sub}</p>
          </div>
          <span className={`text-[9px] uppercase font-bold tracking-widest border px-2 py-1 shrink-0 ${STATUS_STYLES[row.status] ?? 'text-soft-beige/60 border-muted-green'}`}>
            {row.status}
          </span>
        </li>
      ))}
    </ul>
  );
};

export default AdminDashboardPage;
