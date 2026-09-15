import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { TreePine, Calendar, Landmark, Check, HelpCircle, ArrowRight, ShieldCheck, RefreshCw } from 'lucide-react';
import { createBooking, createVolunteerApplication, logScoreAttempt, subscribeToGuides, subscribeToSafaris } from '../lib/adminData';
import { useAuth } from '../context/AuthContext';
import type { Guide, Safari } from '../types';

const GetInvolvedPage: React.FC = () => {
  const { user } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSection = searchParams.get('tab') || 'calculator';
  const [section, setSection] = useState(initialSection);
  const [safaris, setSafaris] = useState<Safari[]>([]);
  const [guides, setGuides] = useState<Guide[]>([]);

  // Form states for Carbon Calculator
  const [flightDuration, setFlightDuration] = useState<'short' | 'medium' | 'long'>('medium');
  const [travelClass, setTravelClass] = useState<'economy' | 'business'>('economy');
  const [passengerCount, setPassengerCount] = useState<number>(1);
  const [calculatedCo2, setCalculatedCo2] = useState<number>(0.85); // Metric tons
  const [treesNeeded, setTreesNeeded] = useState<number>(12);
  const [isCalculated, setIsCalculated] = useState(false);
  const [isSponsoring, setIsSponsoring] = useState(false);
  const [sponsorConfirmed, setSponsorConfirmed] = useState(false);
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');

  // Form states for Eco Booking
  const [selectedTour, setSelectedTour] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [bookingName, setBookingName] = useState('');
  const [bookingEmail, setBookingEmail] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState('');
  const [selectedGuideId, setSelectedGuideId] = useState('');
  // Snapshotted at submit time so the confirmation keeps naming the guide
  // that was actually requested.
  const [confirmedGuideName, setConfirmedGuideName] = useState<string | null>(null);

  // Form states for Volunteer Signup
  const [volunteerName, setVolunteerName] = useState('');
  const [volunteerEmail, setVolunteerEmail] = useState('');
  const [volunteerSkill, setVolunteerSkill] = useState('');
  const [volunteerDesc, setVolunteerDesc] = useState('');
  const [volunteerSuccess, setVolunteerSuccess] = useState(false);
  const [volunteerSubmitting, setVolunteerSubmitting] = useState(false);
  const [volunteerError, setVolunteerError] = useState('');

  // Tracks whether the visitor has actually touched the calculator, so we
  // never log an anonymous score attempt just because the page mounted with
  // its default inputs.
  const hasInteractedRef = useRef(false);
  const scoreLogTimeoutRef = useRef<number | null>(null);

  // Sync state with url parameter changes
  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam && ['calculator', 'tours', 'volunteer'].includes(tabParam)) {
      setSection(tabParam);
    }
  }, [searchParams]);

  // Safaris and guide names are managed by admins (see /admin/safaris and
  // /admin/guides) and read publicly. Guide contacts are never fetched here.
  useEffect(() => {
    const unsubs = [subscribeToSafaris(setSafaris), subscribeToGuides(setGuides)];
    return () => unsubs.forEach((u) => u());
  }, []);

  // Picking a journey pre-selects whichever guide that safari is assigned to;
  // the traveler can still override it with the dropdown below.
  useEffect(() => {
    const safari = safaris.find((s) => s.title === selectedTour);
    setSelectedGuideId(safari?.guideId ?? '');
  }, [selectedTour, safaris]);

  // A signed-in visitor's booking/calculator activity is pre-filled and
  // tagged with their uid so it shows up on their own profile later.
  useEffect(() => {
    if (user) {
      setBookingName((prev) => prev || user.displayName || '');
      setBookingEmail((prev) => prev || user.email || '');
      setVolunteerName((prev) => prev || user.displayName || '');
      setVolunteerEmail((prev) => prev || user.email || '');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const handleSectionChange = (id: string) => {
    setSection(id);
    setSearchParams({ tab: id });
  };

  // Re-calculate emission metrics based on inputs
  useEffect(() => {
    let rawCo2 = 0;
    let baseTrees = 0;

    if (flightDuration === 'short') {
      rawCo2 = 0.25;
      baseTrees = 4;
    } else if (flightDuration === 'medium') {
      rawCo2 = 0.85;
      baseTrees = 12;
    } else {
      rawCo2 = 2.45;
      baseTrees = 32;
    }

    if (travelClass === 'business') {
      rawCo2 *= 1.8;
      baseTrees = Math.ceil(baseTrees * 1.8);
    }

    const co2Result = parseFloat((rawCo2 * passengerCount).toFixed(2));
    const treesResult = baseTrees * passengerCount;

    setCalculatedCo2(co2Result);
    setTreesNeeded(treesResult);
  }, [flightDuration, travelClass, passengerCount]);

  // Log one anonymous score attempt (scale, class, passengers, CO2, trees -
  // never a name or email) shortly after the visitor settles on an input
  // combination. Debounced so adjusting duration/class/passengers in quick
  // succession only records the final value, not every intermediate click.
  useEffect(() => {
    if (!hasInteractedRef.current) return;

    if (scoreLogTimeoutRef.current) window.clearTimeout(scoreLogTimeoutRef.current);
    scoreLogTimeoutRef.current = window.setTimeout(() => {
      void logScoreAttempt({ flightDuration, travelClass, passengerCount, calculatedCo2, treesNeeded, userId: user?.uid ?? null });
    }, 1000);

    return () => {
      if (scoreLogTimeoutRef.current) window.clearTimeout(scoreLogTimeoutRef.current);
    };
  }, [flightDuration, travelClass, passengerCount, calculatedCo2, treesNeeded, user]);

  const triggerCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCalculated(true);
  };

  const submitSponsorship = (e: React.FormEvent) => {
    e.preventDefault();
    if (cardNumber.trim() && cardName.trim()) {
      setIsSponsoring(true);
      setTimeout(() => {
        setIsSponsoring(false);
        setSponsorConfirmed(true);
      }, 2000);
    }
  };

  const submitTourBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!(selectedTour.trim() && bookingDate.trim() && bookingName.trim() && bookingEmail.trim())) return;
    setBookingError('');
    setBookingSubmitting(true);
    const guideName = guides.find((g) => g.id === selectedGuideId)?.name ?? null;
    try {
      await createBooking({
        tourTitle: selectedTour,
        bookingDate,
        name: bookingName,
        email: bookingEmail,
        guideId: selectedGuideId || null,
        guideName,
        userId: user?.uid ?? null,
      });
      setConfirmedGuideName(guideName);
      setBookingSuccess(true);
      setBookingName('');
      setBookingEmail('');
      setTimeout(() => setBookingSuccess(false), 8000);
    } catch (err) {
      console.error('Failed to submit booking', err);
      setBookingError('Something went wrong sending your request. Please try again.');
    } finally {
      setBookingSubmitting(false);
    }
  };

  const submitVolunteer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!(volunteerName.trim() && volunteerEmail.trim() && volunteerSkill.trim() && volunteerDesc.trim())) return;
    setVolunteerError('');
    setVolunteerSubmitting(true);
    try {
      await createVolunteerApplication({ name: volunteerName, email: volunteerEmail, skillField: volunteerSkill, bio: volunteerDesc });
      setVolunteerSuccess(true);
      setVolunteerName('');
      setVolunteerEmail('');
      setVolunteerDesc('');
      setTimeout(() => setVolunteerSuccess(false), 8000);
    } catch (err) {
      console.error('Failed to submit volunteer application', err);
      setVolunteerError('Something went wrong sending your application. Please try again.');
    } finally {
      setVolunteerSubmitting(false);
    }
  };

  return (
    <div id="get-involved-page" className="min-h-screen pt-28 bg-deep-green text-soft-beige">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Breadcrumb row */}
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sage mb-8">
          <Link id="get-involved-prev-link" to="/" className="hover:text-sand transition-colors">Home</Link>
          <span>/</span>
          <span className="text-sand">Join & Support</span>
        </div>

        {/* Header Introduction */}
        <div className="mb-12 max-w-2xl">
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-soft-beige">
            Plant, Travel, or <span className="text-sand font-light">Teach with ZERA</span>
          </h1>
          <p className="text-sm text-soft-beige/70 mt-3 leading-relaxed font-light">
            Sovereign ecology is built on cooperative actions. Select an involvement channel below to calculate flight offsets, reserve verified local homestay packages, or coordinate rural guide training.
          </p>
        </div>

        {/* Tab Controls */}
        <div id="get-involved-tabs" className="flex flex-wrap lg:flex-nowrap gap-4 bg-forest p-2 border border-muted-green rounded-none mb-16 max-w-3xl">
          <button
            id="tab-calculator-control"
            onClick={() => handleSectionChange('calculator')}
            className={`flex-1 py-3 px-5 rounded-none text-xs font-bold uppercase tracking-wider text-center border flex items-center justify-center gap-2 cursor-pointer ${
              section === 'calculator' ? 'bg-charcoal-dark border-sand text-sand font-bold' : 'bg-transparent border-transparent text-soft-beige/80'
            }`}
          >
            <TreePine className="w-4 h-4" /> Offset Calculator
          </button>
          
          <button
            id="tab-tours-control"
            onClick={() => handleSectionChange('tours')}
            className={`flex-1 py-3 px-5 rounded-none text-xs font-bold uppercase tracking-wider text-center border flex items-center justify-center gap-2 cursor-pointer ${
              section === 'tours' ? 'bg-charcoal-dark border-sand text-sand font-bold' : 'bg-transparent border-transparent text-soft-beige/80'
            }`}
          >
            <Calendar className="w-4 h-4" /> Book Safaris
          </button>
          
          <button
            id="tab-volunteer-control"
            onClick={() => handleSectionChange('volunteer')}
            className={`flex-1 py-3 px-5 rounded-none text-xs font-bold uppercase tracking-wider text-center border flex items-center justify-center gap-2 cursor-pointer ${
              section === 'volunteer' ? 'bg-charcoal-dark border-sand text-sand font-bold' : 'bg-transparent border-transparent text-soft-beige/80'
            }`}
          >
            <Landmark className="w-4 h-4" /> Volunteer Hub
          </button>
        </div>

        {/* Active Content Panel */}
        <div id="get-involved-panel-container" className="bg-forest border border-muted-green rounded-none p-8 sm:p-12">
          <AnimatePresence mode="wait">
            {section === 'calculator' && (
              <motion.div
                id="panel-calculator"
                key="calculator"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-start"
              >
                {/* Form Input Side */}
                <div className="lg:col-span-6 flex flex-col gap-6">
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-soft-beige">Analyze Your Airline Score</h3>
                    <p className="text-xs text-soft-beige/70 leading-relaxed mt-2 font-light">Input your primary travel characteristics to evaluate estimated carbon fuel releases, which we map directly to corresponding native agroforestry canopies in Rwanda.</p>
                  </div>

                  <form id="calculator-input-form" onSubmit={triggerCalculate} className="flex flex-col gap-5">
                    {/* Duration Input */}
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-sage">Flight Duration Scale</label>
                      <div className="grid grid-cols-3 gap-3 bg-charcoal-dark p-1.5 rounded-none border border-muted-green">
                        <button
                          type="button"
                          onClick={() => { hasInteractedRef.current = true; setFlightDuration('short'); setIsCalculated(true); }}
                          className={`py-2 rounded-none text-xs font-bold tracking-wide cursor-pointer uppercase ${
                            flightDuration === 'short' ? 'bg-forest border border-muted-green text-sand' : 'text-soft-beige/60'
                          }`}
                        >
                          Short-haul
                        </button>
                        <button
                          type="button"
                          onClick={() => { hasInteractedRef.current = true; setFlightDuration('medium'); setIsCalculated(true); }}
                          className={`py-2 rounded-none text-xs font-bold tracking-wide cursor-pointer uppercase ${
                            flightDuration === 'medium' ? 'bg-forest border border-muted-green text-sand' : 'text-soft-beige/60'
                          }`}
                        >
                          Medium-haul
                        </button>
                        <button
                          type="button"
                          onClick={() => { hasInteractedRef.current = true; setFlightDuration('long'); setIsCalculated(true); }}
                          className={`py-2 rounded-none text-xs font-bold tracking-wide cursor-pointer uppercase ${
                            flightDuration === 'long' ? 'bg-forest border border-muted-green text-sand' : 'text-soft-beige/60'
                          }`}
                        >
                          Long-haul
                        </button>
                      </div>
                    </div>

                    {/* Class Input */}
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-sage">Airlines Sitting Class</label>
                      <div className="grid grid-cols-2 gap-3 bg-charcoal-dark p-1.5 rounded-none border border-muted-green">
                        <button
                          type="button"
                          onClick={() => { hasInteractedRef.current = true; setTravelClass('economy'); setIsCalculated(true); }}
                          className={`py-2 rounded-none text-xs font-bold tracking-wide cursor-pointer uppercase ${
                            travelClass === 'economy' ? 'bg-forest border border-muted-green text-sand' : 'text-soft-beige/60'
                          }`}
                        >
                          Economy
                        </button>
                        <button
                          type="button"
                          onClick={() => { hasInteractedRef.current = true; setTravelClass('business'); setIsCalculated(true); }}
                          className={`py-2 rounded-none text-xs font-bold tracking-wide cursor-pointer uppercase ${
                            travelClass === 'business' ? 'bg-forest border border-muted-green text-sand' : 'text-soft-beige/60'
                          }`}
                        >
                          Premium/Business
                        </button>
                      </div>
                    </div>

                    {/* Passenger count */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="passenger-qty" className="text-xs font-bold uppercase tracking-wider text-sage">Passenger Volume</label>
                      <input
                        id="passenger-qty"
                        type="number"
                        min="1"
                        max="20"
                        value={passengerCount}
                        onChange={(e) => { hasInteractedRef.current = true; setPassengerCount(Math.max(1, parseInt(e.target.value) || 1)); setIsCalculated(true); }}
                        className="px-4 py-3 bg-charcoal-dark border border-muted-green focus:border-sand focus:outline-none rounded-none text-soft-beige text-xs font-bold tracking-wide"
                      />
                    </div>
                  </form>
                </div>

                {/* Score Output & Payment Sponsorship Side */}
                <div className="lg:col-span-6">
                  {sponsorConfirmed ? (
                    <motion.div
                      id="sponsorship-confirmation-panel"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-charcoal-dark border border-sage p-8 rounded-none text-center flex flex-col items-center gap-6 animate-fade-in"
                    >
                      <div className="w-16 h-16 rounded-none bg-sage/30 border border-sage flex items-center justify-center text-sand">
                        <Check className="w-8 h-8" />
                      </div>

                      <div className="flex flex-col">
                        <h4 className="font-serif text-2xl font-bold text-sand">Sponsorship Saved!</h4>
                        <span className="text-[10px] uppercase font-bold tracking-widest text-sage mt-2">Offset Ledger Code: #ZE-{Math.floor(Math.random()*(900000)+100000)}</span>
                      </div>

                      <p className="text-xs text-soft-beige/85 leading-relaxed font-light">
                        Thank you, **{cardName||'Steward'}**! We have assigned **{treesNeeded} native saplings** to agricultural cooperatives operating buffer farms inside Karongi district. We will distribute pre-paid care stubs to local farmer families this cooperative quarter.
                      </p>

                      <button
                        id="calculate-restart-btn"
                        onClick={() => { setSponsorConfirmed(false); setIsCalculated(false); setCardName(''); setCardNumber(''); }}
                        className="inline-flex items-center gap-1.5 text-xs text-sand font-bold uppercase tracking-wider border-b border-sand/40 hover:text-soft-beige transition-colors"
                      >
                        <RefreshCw className="w-3.5 h-3.5" /> Offset Another Commute
                      </button>
                    </motion.div>
                  ) : (
                    <div className="bg-forest border border-muted-green rounded-none p-8 flex flex-col gap-6">
                      <span className="text-[10px] uppercase tracking-widest text-sage font-bold block mb-1">Your Carbon Balance</span>
                      
                      <div className="grid grid-cols-2 gap-4 border-b border-muted-green pb-6">
                        <div>
                          <div className="text-[10px] uppercase tracking-widest text-sage font-mono font-medium">Estimated Emissions</div>
                          <div className="text-3xl font-bold font-mono text-sand mt-1">{calculatedCo2} <span className="text-[10px] uppercase font-sans">Metric Tons CO2</span></div>
                        </div>
                        <div>
                          <div className="text-[10px] uppercase tracking-widest text-sage font-mono font-medium">Native Trees Required</div>
                          <div className="text-3xl font-bold font-mono text-sand mt-1">{treesNeeded} <span className="text-[10px] uppercase font-sans">Saplings</span></div>
                        </div>
                      </div>

                      <div className="text-xs text-soft-beige/70 leading-relaxed font-light">
                        Planting {treesNeeded} trees under our direct stewardship model locks in estimated flights carbon within 8 seasons, while guaranteeing living wages to Rwandan rural family buffer caretakers.
                      </div>

                      {/* Micro-form checkout */}
                      <form id="emissions-offset-payment-form" onSubmit={submitSponsorship} className="flex flex-col gap-4 mt-4">
                        <span className="text-[10px] uppercase tracking-widest text-sage font-bold border-b border-muted-green pb-1">Sponsor Care Stipends ($10 / tree)</span>
                        
                        <div className="flex gap-2 items-center bg-charcoal-dark border border-muted-green text-xs font-mono font-bold text-sand p-3.5 rounded-none">
                          <ShieldCheck className="w-5 h-5 text-sand" /> Total Offset Core Cost: ${treesNeeded * 10}.00 (USD)
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <input
                            id="sponsor-name-input"
                            type="text"
                            value={cardName}
                            onChange={(e) => setCardName(e.target.value)}
                            placeholder="Steward Full Name"
                            className="px-4 py-3 bg-charcoal-dark border border-muted-green text-xs rounded-none focus:outline-none focus:ring-1 focus:ring-sand text-soft-beige"
                            required
                          />
                          <input
                            id="sponsor-card-input"
                            type="text"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value)}
                            placeholder="Card Number"
                            className="px-4 py-3 bg-charcoal-dark border border-muted-green text-xs rounded-none focus:outline-none focus:ring-1 focus:ring-sand text-soft-beige"
                            required
                          />
                        </div>

                        <button
                          id="sponsor-payment-submit-btn"
                          type="submit"
                          disabled={isSponsoring}
                          className="w-full py-4 rounded-none bg-terracotta hover:bg-terracotta/90 text-soft-beige font-bold tracking-wider text-xs uppercase flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg active:scale-95 disabled:opacity-50"
                        >
                          {isSponsoring ? 'Securing ledger...' : `Sponsor & Plant ${treesNeeded} Trees`} <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </form>
                    </div>  
                  )}
                </div>
              </motion.div>
            )}

            {section === 'tours' && (
              <motion.div
                id="panel-tours"
                key="tours"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-start"
              >
                {/* Eco Journeys Catalogue Side */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-soft-beige">Reserve Zero-Emission Journeys</h3>
                    <p className="text-xs text-soft-beige/70 leading-relaxed mt-2 font-light">
                      Browse certified carbon-free Safaris led directly by resident guides. Clicking reserve maps your placement down to family hospitality providers without broker margins.
                    </p>
                  </div>

                  {safaris.length === 0 ? (
                    <div className="text-xs text-soft-beige/50 font-light py-10 text-center border border-dashed border-muted-green">
                      No safaris are published yet - check back soon.
                    </div>
                  ) : (
                    <div className="flex flex-col gap-5">
                      {safaris.map((t) => (
                        <div
                          id={`tour-item-frame-${t.id}`}
                          key={t.id}
                          onClick={() => setSelectedTour(t.title)}
                          className={`p-6 border rounded-none flex justify-between items-center cursor-pointer transition-all ${
                            selectedTour === t.title
                              ? 'bg-charcoal-dark border-sand shadow-inner'
                              : 'bg-forest/50 border-muted-green hover:border-sand'
                          }`}
                        >
                          <div>
                            <span className="text-[9px] uppercase tracking-widest font-bold text-sage">{t.duration} trip scale</span>
                            <h4 className="font-sans text-base font-bold text-soft-beige tracking-wide mt-1.5">{t.title}</h4>
                            <span className="inline-block text-[10px] text-soft-beige/60 mt-1 leading-none">{t.description}</span>
                          </div>
                          <div className="text-right">
                            <span className="text-base font-bold text-sand font-mono block">${t.price}</span>
                            <span className="text-[9px] uppercase tracking-wider text-sage font-bold font-mono">Host payout</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Reservation Booking Form Side */}
                <div className="lg:col-span-5">
                  <div className="bg-forest border border-muted-green rounded-none p-8">
                    {bookingSuccess ? (
                      <motion.div
                        id="booking-confirmation-panel"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center flex flex-col items-center gap-6 py-6 animate-fade-in"
                      >
                        <div className="w-12 h-12 rounded-none bg-sage/35 border border-sage flex items-center justify-center text-sand">
                          <Check className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="font-serif text-lg font-bold text-sand">Reservation Received!</h4>
                          <span className="text-[10px] text-sage font-bold uppercase tracking-wider mt-1.5 block">Response time: 4 Hours</span>
                        </div>
                        <p className="text-xs text-soft-beige/80 leading-relaxed font-light">
                          {confirmedGuideName
                            ? <>Your requested guide, <strong className="font-bold text-sand">{confirmedGuideName}</strong>, will email your complete ecological route, solar homestay profiles, and e-bike safety briefings.</>
                            : <>Our local hospitality coordinator will assign your guide and email your complete ecological route, solar homestay profiles, and e-bike safety briefings.</>}
                        </p>
                      </motion.div>
                    ) : (
                      <form id="tour-reservation-booking-form" onSubmit={submitTourBooking} className="flex flex-col gap-4">
                        <span className="text-[10px] uppercase tracking-widest text-sage font-bold border-b border-muted-green pb-1 block">Request Safe Placement Slot</span>

                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="booking-tour-selector" className="text-[10px] font-bold uppercase tracking-wider text-sage">Selected Journey</label>
                          <select
                            id="booking-tour-selector"
                            value={selectedTour}
                            onChange={(e) => setSelectedTour(e.target.value)}
                            className="px-4 py-3 bg-charcoal-dark border border-muted-green  focus:border-sand text-xs rounded-none font-semibold focus:outline-none"
                            required
                          >
                            <option value="" disabled className="text-soft-beige font-bold">-- Choose a Safari Program --</option>
                            {safaris.map(t => (
                              <option key={t.id} value={t.title} className="text-soft-beige font-bold text-xs">{t.title}</option>
                            ))}
                          </select>
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="booking-date-picker" className="text-[10px] font-bold uppercase tracking-wider text-sage">Desired Departure Date</label>
                          <input
                            id="booking-date-picker"
                            type="date"
                            value={bookingDate}
                            min={new Date().toISOString().split("T")[0]}
                            onChange={(e) => setBookingDate(e.target.value)}
                            className="px-4 py-3 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige focus:outline-none"
                            required
                          />
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="booking-guide-selector" className="text-[10px] font-bold uppercase tracking-wider text-sage">Lead Guide</label>
                          <select
                            id="booking-guide-selector"
                            value={selectedGuideId}
                            onChange={(e) => setSelectedGuideId(e.target.value)}
                            disabled={guides.length === 0}
                            className="px-4 py-3 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige font-semibold focus:outline-none disabled:opacity-50"
                          >
                            <option value="" className="text-soft-beige font-bold">
                              {guides.length === 0 ? 'No guides available yet' : 'No preference - assign one for me'}
                            </option>
                            {guides.map((g) => (
                              <option key={g.id} value={g.id} className="text-soft-beige font-bold text-xs">{g.name}</option>
                            ))}
                          </select>
                          <span className="text-[10px] text-soft-beige/45 leading-relaxed">
                            Pre-filled with this journey's usual guide - change it if you'd prefer someone else.
                          </span>
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="booking-name-field" className="text-[10px] font-bold uppercase tracking-wider text-sage">Your Name</label>
                          <input
                            id="booking-name-field"
                            type="text"
                            value={bookingName}
                            onChange={(e) => setBookingName(e.target.value)}
                            placeholder="Steven Shema"
                            className="px-4 py-3 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige focus:outline-none"
                            required
                          />
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="booking-email-field" className="text-[10px] font-bold uppercase tracking-wider text-sage">Contact Email</label>
                          <input
                            id="booking-email-field"
                            type="email"
                            value={bookingEmail}
                            onChange={(e) => setBookingEmail(e.target.value)}
                            placeholder="steven@gmail.com"
                            className="px-4 py-3 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige focus:outline-none"
                            required
                          />
                        </div>

                        {bookingError && (
                          <p className="text-xs text-terracotta leading-relaxed">{bookingError}</p>
                        )}

                        <button
                          id="booking-submit-btn"
                          type="submit"
                          disabled={bookingSubmitting}
                          className="w-full py-3.5 bg-terracotta hover:bg-terracotta/90 text-soft-beige text-xs font-bold uppercase tracking-wider rounded-none transition-all cursor-pointer active:scale-95 shadow-md mt-4 disabled:opacity-50"
                        >
                          {bookingSubmitting ? 'Sending request...' : 'Request Space Placement'}
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {section === 'volunteer' && (
              <motion.div
                id="panel-volunteer"
                key="volunteer"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-start"
              >
                {/* Volunteer Information Side */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-soft-beige">Contribute Stewardship Skills</h3>
                    <p className="text-xs text-soft-beige/70 leading-relaxed mt-2 font-light">
                      Sustainable stewardship requires diverse intellectual tools. We coordinate small cohorts of travelers and virtual mentors to support rural libraries, manage mobile-ledger cooperative accounting training, or run local youth eco-clubs.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div id="vol-option-1" className="bg-forest p-6 rounded-none border border-muted-green flex flex-col justify-between">
                      <div>
                        <span className="text-[9px] uppercase font-bold tracking-widest text-soft-beige bg-charcoal-dark border border-muted-green px-2.5 py-0.5 rounded-none">Youth Clubs</span>
                        <h4 className="font-sans text-sm font-bold text-soft-beige mt-4">Tutor Junior Eco-Guides</h4>
                        <p className="text-xs text-soft-beige/65 leading-relaxed mt-2">Teach local secondary students basic bird identification, native botany, or localized English guidelines.</p>
                      </div>
                      <span className="text-[10px] text-sand font-bold tracking-wider uppercase mt-4 block">1-2 Hours/Week</span>
                    </div>

                    <div id="vol-option-2" className="bg-forest p-6 rounded-none border border-muted-green flex flex-col justify-between">
                      <div>
                        <span className="text-[9px] uppercase font-bold tracking-widest text-soft-beige bg-charcoal-dark border border-muted-green px-2.5 py-0.5 rounded-none">Tech & Ledgers</span>
                        <h4 className="font-sans text-sm font-bold text-soft-beige mt-4">Support Cooperative Portals</h4>
                        <p className="text-xs text-soft-beige/65 leading-relaxed mt-2">Assist female weavers and organic farmers with computer setups, mobile wallet sync, and simple calculations.</p>
                      </div>
                      <span className="text-[10px] text-sand font-bold tracking-wider uppercase mt-4 block">Remote or In-person</span>
                    </div>
                  </div>
                </div>

                {/* Volunteer Application Form Side */}
                <div className="lg:col-span-5">
                  <div className="bg-forest border border-muted-green rounded-none p-8">
                    {volunteerSuccess ? (
                      <motion.div
                        id="volunteer-confirmation-panel"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center flex flex-col items-center gap-6 py-6 animate-fade-in"
                      >
                        <div className="w-12 h-12 rounded-none bg-sage/35 border border-sage flex items-center justify-center text-sand">
                          <Check className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="font-serif text-lg font-bold text-sand">Application Recorded!</h4>
                          <span className="text-[10px] text-sage font-bold uppercase tracking-wider mt-1.5 block">Response time: 48 Hours</span>
                        </div>
                        <p className="text-xs text-soft-beige/80 leading-relaxed font-light">
                          Our cultural director (Rachel Keza) will schedule a virtual video briefing to coordinate class schedules and curriculums.
                        </p>
                      </motion.div>
                    ) : (
                      <form id="volunteer-application-form" onSubmit={submitVolunteer} className="flex flex-col gap-4">
                        <span className="text-[10px] uppercase tracking-widest text-sage font-bold border-b border-muted-green pb-1 block">Apply for Stewardship Cohorts</span>

                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="volunteer-name-field" className="text-[10px] font-bold uppercase tracking-wider text-sage">Full Name</label>
                          <input
                            id="volunteer-name-field"
                            type="text"
                            value={volunteerName}
                            onChange={(e) => setVolunteerName(e.target.value)}
                            placeholder="Rachel Keza"
                            className="px-4 py-3 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige focus:outline-none"
                            required
                          />
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="volunteer-email-field" className="text-[10px] font-bold uppercase tracking-wider text-sage">Contact Email</label>
                          <input
                            id="volunteer-email-field"
                            type="email"
                            value={volunteerEmail}
                            onChange={(e) => setVolunteerEmail(e.target.value)}
                            placeholder="rachel@gmail.com"
                            className="px-4 py-3 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige focus:outline-none"
                            required
                          />
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="volunteer-skill-select" className="text-[10px] font-bold uppercase tracking-wider text-sage">Primary Focus Field</label>
                          <select
                            id="volunteer-skill-select"
                            value={volunteerSkill}
                            onChange={(e) => setVolunteerSkill(e.target.value)}
                            className="px-4 py-3 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige font-semibold focus:outline-none"
                            required
                          >
                            <option value="" disabled className="text-soft-beige font-bold">-- Choose a Field --</option>
                            <option value="Youth Eco-Clubs tutoring" className="text-soft-beige font-bold text-xs">Youth Eco-Clubs Expressing</option>
                            <option value="Cooperative mobile financial ledgers" className="text-soft-beige font-bold text-xs">Cooperative Ledger Literacy</option>
                            <option value="Plastic-free campaign coordination" className="text-soft-beige font-bold text-xs">Plastic-Free Village Campaigns</option>
                          </select>
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="volunteer-desc-field" className="text-[10px] font-bold uppercase tracking-wider text-sage">Steward Bio & Background</label>
                          <textarea
                            id="volunteer-desc-field"
                            value={volunteerDesc}
                            onChange={(e) => setVolunteerDesc(e.target.value)}
                            rows={4}
                            placeholder="Briefly share any teaching, tech, conservation, or agricultural experience you would love to bring..."
                            className="px-4 py-3 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige focus:outline-none placeholder-soft-beige/35 leading-relaxed"
                            required
                          />
                        </div>

                        {volunteerError && (
                          <p className="text-xs text-terracotta leading-relaxed">{volunteerError}</p>
                        )}

                        <button
                          id="volunteer-submit-btn"
                          type="submit"
                          disabled={volunteerSubmitting}
                          className="w-full py-3.5 bg-terracotta hover:bg-terracotta/90 text-soft-beige text-xs font-bold uppercase tracking-wider rounded-none transition-all cursor-pointer active:scale-95 shadow-md mt-4 disabled:opacity-50"
                        >
                          {volunteerSubmitting ? 'Submitting...' : 'Submit Cohort Application'}
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default GetInvolvedPage;
