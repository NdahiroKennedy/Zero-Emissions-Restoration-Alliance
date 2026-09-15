import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, BellOff, Calendar, Check, Gauge, Save, Sparkles, User as UserIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { subscribeToUserBookings, subscribeToUserScoreAttempts } from '../lib/adminData';
import { FOCUS_AREAS } from '../data';
import type { Booking, ScoreAttempt } from '../types';

const STATUS_STYLES: Record<string, string> = {
  pending: 'text-sand border-sand/40',
  confirmed: 'text-sage border-sage/40',
  declined: 'text-terracotta border-terracotta/40',
};

const DURATION_LABELS: Record<string, string> = {
  short: 'Short-haul',
  medium: 'Medium-haul',
  long: 'Long-haul',
};

const CLASS_LABELS: Record<string, string> = {
  economy: 'Economy',
  business: 'Premium/Business',
};

const focusAreaTitle = (id: string) => FOCUS_AREAS.find((a) => a.id === id)?.title ?? id;

const ProfilePage: React.FC = () => {
  const { user, updateDisplayName, notificationsEnabled, setNotificationsEnabled, unseenProjects, markProjectsSeen } = useAuth();

  const [name, setName] = useState(user?.displayName ?? '');
  const [nameSaving, setNameSaving] = useState(false);
  const [nameSaved, setNameSaved] = useState(false);
  const [nameError, setNameError] = useState('');

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [scores, setScores] = useState<ScoreAttempt[]>([]);
  const [notifBusy, setNotifBusy] = useState(false);

  useEffect(() => {
    setName(user?.displayName ?? '');
  }, [user?.displayName]);

  useEffect(() => {
    if (!user) return;
    const unsubs = [
      subscribeToUserBookings(user.uid, setBookings),
      subscribeToUserScoreAttempts(user.uid, setScores),
    ];
    return () => unsubs.forEach((u) => u());
  }, [user]);

  const handleSaveName = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setNameError('');
    setNameSaving(true);
    try {
      await updateDisplayName(name.trim());
      setNameSaved(true);
      setTimeout(() => setNameSaved(false), 4000);
    } catch (err) {
      console.error('Failed to update name', err);
      setNameError('Could not save your name. Please try again.');
    } finally {
      setNameSaving(false);
    }
  };

  const toggleNotifications = async () => {
    setNotifBusy(true);
    try {
      await setNotificationsEnabled(!notificationsEnabled);
    } catch (err) {
      console.error('Failed to update notification preference', err);
    } finally {
      setNotifBusy(false);
    }
  };

  const handleMarkSeen = async () => {
    try {
      await markProjectsSeen();
    } catch (err) {
      console.error('Failed to mark projects as seen', err);
    }
  };

  if (!user) return null;

  return (
    <div id="profile-page" className="min-h-screen pt-28 pb-20 bg-deep-green text-soft-beige">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sage mb-8">
          <Link to="/" className="hover:text-sand transition-colors">Home</Link>
          <span>/</span>
          <span className="text-sand">My Account</span>
        </div>

        <div className="mb-12 max-w-2xl">
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-soft-beige">
            Your <span className="text-sand font-light">ZERA Account</span>
          </h1>
          <p className="text-sm text-soft-beige/70 mt-3 leading-relaxed font-light">
            Update your name, review your tour bookings and calculator score, and manage new-project notifications.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left column: identity + notifications */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="bg-forest border border-muted-green rounded-none p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-9 h-9 rounded-none bg-charcoal-dark border border-muted-green flex items-center justify-center text-sage">
                  <UserIcon className="w-4 h-4" />
                </div>
                <h2 className="font-serif text-lg font-bold text-soft-beige">Your Details</h2>
              </div>

              <div className="flex flex-col gap-1.5 mb-5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-sage">Email (read-only)</span>
                <span className="px-4 py-3 bg-charcoal-dark border border-muted-green text-xs text-soft-beige/70">{user.email}</span>
              </div>

              <form id="profile-name-form" onSubmit={handleSaveName} className="flex flex-col gap-3">
                <label htmlFor="profile-name-input" className="text-[10px] font-bold uppercase tracking-wider text-sage">Full Name</label>
                <input
                  id="profile-name-input"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Add your name"
                  className="px-4 py-3 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige focus:outline-none"
                  required
                />
                {nameError && <p className="text-xs text-terracotta leading-relaxed">{nameError}</p>}
                <button
                  id="profile-name-save-btn"
                  type="submit"
                  disabled={nameSaving || name.trim() === (user.displayName ?? '')}
                  className="self-start px-5 py-2.5 bg-terracotta hover:bg-terracotta/90 text-soft-beige text-xs font-bold uppercase tracking-wider rounded-none transition-all active:scale-95 disabled:opacity-50 flex items-center gap-2"
                >
                  {nameSaved ? <Check className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
                  {nameSaving ? 'Saving...' : nameSaved ? 'Saved' : 'Save Name'}
                </button>
              </form>
            </div>

            <div className="bg-forest border border-muted-green rounded-none p-8">
              <div className="flex items-center justify-between mb-6 gap-3 flex-wrap">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-none bg-charcoal-dark border border-muted-green flex items-center justify-center text-sage">
                    {notificationsEnabled ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
                  </div>
                  <h2 className="font-serif text-lg font-bold text-soft-beige">New Project Alerts</h2>
                </div>
                <button
                  id="notifications-toggle-btn"
                  type="button"
                  onClick={toggleNotifications}
                  disabled={notifBusy}
                  className={`px-4 py-2 border text-[10px] font-bold uppercase tracking-widest transition-colors disabled:opacity-50 ${
                    notificationsEnabled ? 'border-sage text-sage hover:bg-sage/10' : 'border-muted-green text-soft-beige/60 hover:border-sand'
                  }`}
                >
                  {notificationsEnabled ? 'On' : 'Off'}
                </button>
              </div>

              {!notificationsEnabled ? (
                <p className="text-xs text-soft-beige/60 font-light leading-relaxed">
                  You won't be notified about new projects. Turn alerts back on any time.
                </p>
              ) : unseenProjects.length === 0 ? (
                <p className="text-xs text-soft-beige/60 font-light leading-relaxed">
                  You're all caught up - we'll flag anything new here as soon as it's added.
                </p>
              ) : (
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-widest text-sand font-bold">{unseenProjects.length} new</span>
                    <button
                      id="mark-projects-seen-btn"
                      type="button"
                      onClick={handleMarkSeen}
                      className="text-[10px] uppercase font-bold tracking-widest text-sage hover:text-sand transition-colors"
                    >
                      Mark all as read
                    </button>
                  </div>
                  <ul className="flex flex-col gap-3">
                    {unseenProjects.map((p) => (
                      <li id={`notification-project-${p.id}`} key={p.id} className="bg-charcoal-dark border border-sand/30 p-4">
                        <div className="flex items-center gap-2 mb-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-sand shrink-0" />
                          <span className="text-[9px] uppercase font-bold tracking-widest text-sage">{focusAreaTitle(p.focusAreaId)}</span>
                        </div>
                        <h4 className="text-xs font-bold text-soft-beige">{p.title}</h4>
                        <p className="text-[11px] text-soft-beige/65 font-light leading-relaxed mt-1">{p.description}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Right column: bookings + score */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="bg-forest border border-muted-green rounded-none p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-9 h-9 rounded-none bg-charcoal-dark border border-muted-green flex items-center justify-center text-sage">
                  <Calendar className="w-4 h-4" />
                </div>
                <h2 className="font-serif text-lg font-bold text-soft-beige">My Bookings</h2>
              </div>

              {bookings.length === 0 ? (
                <div className="text-xs text-soft-beige/50 font-light py-8 text-center border border-dashed border-muted-green">
                  No bookings yet. <Link to="/get-involved?tab=tours" className="text-sand hover:text-soft-beige">Browse safaris</Link>
                </div>
              ) : (
                <ul className="flex flex-col divide-y divide-muted-green/30">
                  {bookings.map((b) => (
                    <li id={`profile-booking-${b.id}`} key={b.id} className="flex items-center justify-between gap-3 py-4">
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-soft-beige truncate">{b.tourTitle}</p>
                        <p className="text-[11px] text-soft-beige/60 mt-0.5">{b.bookingDate || 'Date pending'}</p>
                      </div>
                      <span className={`text-[9px] uppercase font-bold tracking-widest border px-2 py-1 shrink-0 ${STATUS_STYLES[b.status] ?? 'text-soft-beige/60 border-muted-green'}`}>
                        {b.status}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="bg-forest border border-muted-green rounded-none p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-9 h-9 rounded-none bg-charcoal-dark border border-muted-green flex items-center justify-center text-sage">
                  <Gauge className="w-4 h-4" />
                </div>
                <h2 className="font-serif text-lg font-bold text-soft-beige">My Carbon Score</h2>
              </div>

              {scores.length === 0 ? (
                <div className="text-xs text-soft-beige/50 font-light py-8 text-center border border-dashed border-muted-green">
                  You haven't tried the offset calculator yet. <Link to="/get-involved?tab=calculator" className="text-sand hover:text-soft-beige">Calculate your score</Link>
                </div>
              ) : (
                <ul className="flex flex-col divide-y divide-muted-green/30">
                  {scores.map((s) => (
                    <li id={`profile-score-${s.id}`} key={s.id} className="flex items-center justify-between gap-3 py-4">
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-soft-beige">{DURATION_LABELS[s.flightDuration]} &middot; {CLASS_LABELS[s.travelClass]}</p>
                        <p className="text-[11px] text-soft-beige/60 mt-0.5">{s.passengerCount} passenger{s.passengerCount === 1 ? '' : 's'}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-sm font-bold font-mono text-sand block">{s.calculatedCo2}t CO2</span>
                        <span className="text-[10px] text-sage font-bold uppercase tracking-wide">{s.treesNeeded} trees</span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
