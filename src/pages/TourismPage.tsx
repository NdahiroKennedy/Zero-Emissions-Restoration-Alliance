import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Check, Clock, MapPin, Users, Leaf } from 'lucide-react';
import TourismModel from '../components/TourismModel';
import { createBooking, subscribeToGuides, subscribeToTourismPackages } from '../lib/adminData';
import { useAuth } from '../context/AuthContext';
import type { Guide, TourismPackage } from '../types';
import fallbackImage from '../../assets/images/community.jpeg';

const inputClass =
  'px-4 py-3 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige focus:outline-none';

const TourismPage: React.FC = () => {
  const { user } = useAuth();
  const [packages, setPackages] = useState<TourismPackage[]>([]);
  const [guides, setGuides] = useState<Guide[]>([]);
  const [loaded, setLoaded] = useState(false);

  const [selectedId, setSelectedId] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [travelers, setTravelers] = useState(1);
  const [selectedGuideId, setSelectedGuideId] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<{ title: string; guideName: string | null } | null>(null);

  useEffect(() => {
    const unsubs = [
      subscribeToTourismPackages((rows) => {
        setPackages(rows);
        setLoaded(true);
      }),
      subscribeToGuides(setGuides),
    ];
    return () => unsubs.forEach((u) => u());
  }, []);

  useEffect(() => {
    if (user) {
      setName((prev) => prev || user.displayName || '');
      setEmail((prev) => prev || user.email || '');
    }
  }, [user]);

  const selected = useMemo(() => packages.find((p) => p.id === selectedId) ?? null, [packages, selectedId]);

  // Picking a package pre-selects its usual guide and clamps the party size
  // to what that package can host.
  useEffect(() => {
    setSelectedGuideId(selected?.guideId ?? '');
    if (selected) setTravelers((t) => Math.min(Math.max(1, t), selected.maxTravelers));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected?.id]);

  const choosePackage = (id: string) => {
    setSelectedId(id);
    setConfirmed(null);
    document.getElementById('tourism-booking-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!(selected && bookingDate && name.trim() && email.trim())) return;
    setError('');
    setSubmitting(true);
    const guideName = guides.find((g) => g.id === selectedGuideId)?.name ?? null;
    try {
      await createBooking({
        tourTitle: selected.title,
        bookingDate,
        name,
        email,
        guideId: selectedGuideId || null,
        guideName,
        userId: user?.uid ?? null,
        packageId: selected.id,
        travelers,
      });
      setConfirmed({ title: selected.title, guideName });
      setSelectedId('');
      setBookingDate('');
      setTravelers(1);
    } catch (err) {
      console.error('Failed to submit tourism booking', err);
      setError('Something went wrong sending your request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div id="tourism-page" className="min-h-screen pt-28 bg-deep-green text-soft-beige">
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumb row */}
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sage mb-8">
          <Link id="tourism-prev-link" to="/" className="hover:text-sand transition-colors">Home</Link>
          <span>/</span>
          <span className="text-sand">Tourism</span>
        </div>

        {/* Intro */}
        <div className="mb-12 max-w-2xl">
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-soft-beige">
            Travel that <span className="text-sand font-light">regenerates</span>
          </h1>
          <p className="text-sm text-soft-beige/70 mt-3 leading-relaxed font-light">
            Zero-emission journeys led by resident guides, with nights in family homestays and every dollar spent inside the
            village. Pick a package below and request your dates - our team confirms within a few hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-start mb-24">
          {/* Packages */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {!loaded ? (
              <div className="text-xs text-soft-beige/50 font-light py-16 text-center border border-dashed border-muted-green">
                Loading packages...
              </div>
            ) : packages.length === 0 ? (
              <div className="text-xs text-soft-beige/50 font-light py-16 text-center border border-dashed border-muted-green">
                No tourism packages are published yet - check back soon.
              </div>
            ) : (
              packages.map((p, index) => (
                <motion.article
                  id={`tourism-package-${p.id}`}
                  key={p.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.4, delay: Math.min(index, 4) * 0.08 }}
                  className={`bg-forest border rounded-none overflow-hidden flex flex-col sm:flex-row transition-all duration-300 ${
                    selectedId === p.id ? 'border-sand' : 'border-muted-green hover:border-sand'
                  }`}
                >
                  <div className="sm:w-56 shrink-0 h-48 sm:h-auto relative overflow-hidden on-media">
                    <img
                      src={p.imageUrl || fallbackImage}
                      alt={p.title}
                      className="absolute inset-0 w-full h-full object-cover"
                      onError={(e) => { e.currentTarget.src = fallbackImage; }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-deep-green/60 to-transparent" />
                  </div>

                  <div className="p-6 flex flex-col gap-3 flex-1 min-w-0">
                    <div className="flex items-center gap-3 flex-wrap text-[10px] uppercase tracking-widest font-bold text-sage">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {p.duration}</span>
                      {p.location && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {p.location}</span>}
                      <span className="flex items-center gap-1"><Users className="w-3 h-3" /> Up to {p.maxTravelers}</span>
                    </div>
                    <h2 className="font-serif text-lg font-bold text-soft-beige">{p.title}</h2>
                    <p className="text-xs text-soft-beige/70 leading-relaxed font-light">{p.description}</p>

                    {p.highlights.length > 0 && (
                      <ul className="flex flex-col gap-1.5 mt-1">
                        {p.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2 text-[11px] text-soft-beige/75">
                            <Leaf className="w-3 h-3 text-sage mt-0.5 shrink-0" /> {h}
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="flex items-end justify-between gap-4 mt-auto pt-4 border-t border-muted-green/40">
                      <div>
                        <span className="text-base font-bold text-sand font-mono block">${p.price}</span>
                        <span className="text-[9px] uppercase tracking-wider text-sage font-bold">Per traveler</span>
                      </div>
                      <button
                        id={`tourism-select-${p.id}`}
                        type="button"
                        onClick={() => choosePackage(p.id)}
                        className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-none transition-all active:scale-95 ${
                          selectedId === p.id
                            ? 'bg-charcoal-dark border border-sand text-sand'
                            : 'bg-terracotta hover:bg-terracotta/90 text-soft-beige'
                        }`}
                      >
                        {selectedId === p.id ? 'Selected' : 'Book Package'}
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))
            )}
          </div>

          {/* Booking form */}
          <div id="tourism-booking-panel" className="lg:col-span-5 lg:sticky lg:top-32 scroll-mt-32">
            <div className="bg-forest border border-muted-green rounded-none p-8">
              {confirmed ? (
                <motion.div
                  id="tourism-booking-confirmation"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center flex flex-col items-center gap-6 py-6"
                >
                  <div className="w-12 h-12 rounded-none bg-sage/35 border border-sage flex items-center justify-center text-sand">
                    <Check className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-sand">Booking Request Received!</h3>
                    <span className="text-[10px] text-sage font-bold uppercase tracking-wider mt-1.5 block">{confirmed.title}</span>
                  </div>
                  <p className="text-xs text-soft-beige/80 leading-relaxed font-light">
                    {confirmed.guideName
                      ? <>Your requested guide, <strong className="font-bold text-sand">{confirmed.guideName}</strong>, will email your itinerary and confirm your dates.</>
                      : <>Our hospitality coordinator will assign your guide and email your itinerary to confirm your dates.</>}
                  </p>
                  {user ? (
                    <Link to="/profile" className="text-[11px] font-bold uppercase tracking-wider text-sand hover:text-soft-beige transition-colors">
                      Track it on your profile
                    </Link>
                  ) : (
                    <button type="button" onClick={() => setConfirmed(null)} className="text-[11px] font-bold uppercase tracking-wider text-sand hover:text-soft-beige transition-colors">
                      Book another package
                    </button>
                  )}
                </motion.div>
              ) : (
                <form id="tourism-booking-form" onSubmit={submit} className="flex flex-col gap-4">
                  <span className="text-[10px] uppercase tracking-widest text-sage font-bold border-b border-muted-green pb-1 block">Book a Package</span>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="tourism-package-select" className="text-[10px] font-bold uppercase tracking-wider text-sage">Package</label>
                    <select
                      id="tourism-package-select"
                      value={selectedId}
                      onChange={(e) => setSelectedId(e.target.value)}
                      className={`${inputClass} font-semibold`}
                      required
                    >
                      <option value="" disabled>-- Choose a Package --</option>
                      {packages.map((p) => (
                        <option key={p.id} value={p.id}>{p.title}</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="tourism-date-picker" className="text-[10px] font-bold uppercase tracking-wider text-sage">Arrival Date</label>
                      <input
                        id="tourism-date-picker"
                        type="date"
                        value={bookingDate}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={(e) => setBookingDate(e.target.value)}
                        className={inputClass}
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="tourism-travelers-input" className="text-[10px] font-bold uppercase tracking-wider text-sage">Travelers</label>
                      <input
                        id="tourism-travelers-input"
                        type="number"
                        min={1}
                        max={selected?.maxTravelers ?? 20}
                        value={travelers}
                        onChange={(e) => setTravelers(Math.min(Math.max(1, Number(e.target.value) || 1), selected?.maxTravelers ?? 20))}
                        className={inputClass}
                        required
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="tourism-guide-select" className="text-[10px] font-bold uppercase tracking-wider text-sage">Lead Guide</label>
                    <select
                      id="tourism-guide-select"
                      value={selectedGuideId}
                      onChange={(e) => setSelectedGuideId(e.target.value)}
                      disabled={guides.length === 0}
                      className={`${inputClass} font-semibold disabled:opacity-50`}
                    >
                      <option value="">{guides.length === 0 ? 'No guides available yet' : 'No preference - assign one for me'}</option>
                      {guides.map((g) => (
                        <option key={g.id} value={g.id}>{g.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="tourism-name-field" className="text-[10px] font-bold uppercase tracking-wider text-sage">Your Name</label>
                    <input id="tourism-name-field" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Steven Shema" className={inputClass} required />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="tourism-email-field" className="text-[10px] font-bold uppercase tracking-wider text-sage">Contact Email</label>
                    <input id="tourism-email-field" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="steven@gmail.com" className={inputClass} required />
                  </div>

                  {selected && (
                    <div className="flex items-center justify-between bg-charcoal-dark border border-muted-green px-4 py-3">
                      <span className="text-[10px] uppercase tracking-widest font-bold text-sage">Estimated total</span>
                      <span className="text-sm font-bold text-sand font-mono">${selected.price * travelers}</span>
                    </div>
                  )}

                  {error && <p className="text-xs text-terracotta leading-relaxed">{error}</p>}

                  <button
                    id="tourism-booking-submit"
                    type="submit"
                    disabled={submitting || packages.length === 0}
                    className="w-full py-3.5 bg-terracotta hover:bg-terracotta/90 text-soft-beige text-xs font-bold uppercase tracking-wider rounded-none transition-all cursor-pointer active:scale-95 shadow-md mt-2 disabled:opacity-50"
                  >
                    {submitting ? 'Sending request...' : 'Request Booking'}
                  </button>
                  <span className="text-[10px] text-soft-beige/45 leading-relaxed text-center">
                    No payment is taken now - we confirm availability by email first.
                  </span>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <TourismModel />
    </div>
  );
};

export default TourismPage;
