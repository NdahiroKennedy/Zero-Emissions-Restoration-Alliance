import React, { useEffect, useState, useRef } from 'react';
import type { ViewState } from '../App';

export type FocusAreaId = 'tourism' | 'women' | 'education';

interface FocusAreaContent {
  id: FocusAreaId;
  title: string;
  subtitle: string;
  intro: string[];
  mainSectionTitle?: string;
  mainSectionContent?: string[];
  featuresTitle: string;
  features: { title: string; description: string }[];
  ctaText: string;
  ctaLink?: string;
  ctaIsMail?: boolean;
  ctaAction?: 'link' | 'modal';
  ctaNote?: React.ReactNode;
  didYouKnow: string[];
}

const contentData: Record<FocusAreaId, FocusAreaContent> = {
  tourism: {
    id: 'tourism',
    title: "Carbon-Free Tourism & Reforestation",
    subtitle: "Travel with purpose. Travel that gives back. Travel that plants life.",
    intro: [
      "ZERA’s carbon-free tourism introduces travelers to Rwanda’s nature and communities in a way that restores the environment and strengthens local livelihoods.",
      "We focus on tree planting, carbon awareness, community connection, and meaningful exchanges between travelers and the people who call these landscapes home."
    ],
    mainSectionTitle: "Why Carbon-Free Tourism Matters",
    mainSectionContent: [
      "Rwanda’s tourism industry is growing — and it can grow even greener.",
      "Electric safari vehicles and carbon-neutral transport are still limited in Rwanda, slowing down the transition to fully carbon-free travel. ZERA uses this moment not as a limitation, but as a call to action.",
      "Until electric and solar safari cars are available, we lead advocacy efforts that highlight what Rwanda needs to achieve this vision — and why it matters.",
      "We run normal tours while building public awareness, gathering partners, and preparing for a future where carbon-free transport is accessible to all."
    ],
    featuresTitle: "How Our Tourism Experience Works",
    features: [
      {
        title: "Tree Planting & Restoration",
        description: "Every traveler plants a tree with a local family or youth group. Each tree is part of our long-term restoration sites and remains connected to you through updates."
      },
      {
        title: "Community Learning & Connection",
        description: "Visitors meet mothers, youth, and children — sharing activities that build understanding and directly support families."
      },
      {
        title: "Reflection & Storytelling",
        description: "Every traveler ends their visit with a moment of reflection. Stories, photos, and thoughts become part of ZERA’s archive of Giving Back Journeys."
      }
    ],
    ctaText: "Book Experience",
    ctaAction: 'modal',
    ctaNote: (
        <ul className="list-disc list-inside mt-4 text-sm md:text-base opacity-80">
            <li>Half-day & full-day tours</li>
            <li>Tree planting itineraries</li>
            <li>Community learning visits</li>
            <li>Story-based travel experiences</li>
        </ul>
    ),
    didYouKnow: [
      "One mature tree absorbs up to 22 kg of CO₂ per year.",
      "Rwanda aims to be a carbon-neutral nation by 2050.",
      "Traveling with intention reduces emissions by almost 30%.",
      "Agroforestry improves crop yields for families by 20–60%."
    ]
  },
  women: {
    id: 'women',
    title: "Women’s Empowerment",
    subtitle: "Behind every thriving home is a woman with courage and ideas.",
    intro: [
      "ZERA supports single mothers through eco-friendly income activities, dignity-building work, and long-term opportunities that uplift homes and reshape communities.",
      "We work with mothers who carry their families with resilience, love, and an unshakeable desire to build a better future for their children."
    ],
    featuresTitle: "What the Program Offers",
    features: [
      {
        title: "Eco-Craft Income Support",
        description: "Mothers create paper envelopes and other eco-crafts that provide daily income and strengthen confidence."
      },
      {
        title: "Savings for the Future",
        description: "Each mother saves a portion of her earnings toward long-term goals — including becoming future owners of green transport in Rwanda. This positions them as future leaders in sustainable mobility."
      },
      {
        title: "Restoring Dignity Through Community Work",
        description: "Reagan’s upcoming blog shares how these mothers regain dignity they once lost — becoming the heroes of their own communities through love and resilience."
      }
    ],
    ctaText: "Support Our Mothers",
    ctaNote: (
        <div className="mt-6 bg-deep-green/10 dark:bg-white/10 p-6 rounded-lg border border-deep-green/20 dark:border-white/20">
            <h4 className="font-bold text-xl mb-2">Donations for the Mothers</h4>
            <p className="mb-2">Anyone can support this program directly.</p>
            <p className="font-mono text-lg font-bold">Donation Number: +250 784 325 750</p>
            <p className="text-sm opacity-80">Names: Ndahiro Kennedy</p>
        </div>
    ),
    didYouKnow: [
      "Every $1 earned by a mother returns up to $3 in community benefit.",
      "Women reinvest 90% of income into their families.",
      "Eco-crafting reduces waste and promotes circular economy habits.",
      "Supporting one mother transforms the future of an entire household."
    ]
  },
  education: {
    id: 'education',
    title: "Child Education Support",
    subtitle: "Every child deserves the chance to stay in school, learn, dream, and build a stable future.",
    intro: [
      "ZERA’s Child Education Program supports primary-school children from vulnerable households through school fees, materials, encouragement, and community care."
    ],
    featuresTitle: "How It Works",
    features: [
      {
        title: "School Fees Support",
        description: "Children receive support through our Mpoza Hopes Community link, ensuring they remain in school throughout the year."
      },
      {
        title: "Family Connection",
        description: "We work closely with mothers, guardians, teachers, and local leaders to keep each child supported."
      },
      {
        title: "Community Role Models",
        description: "Youth and mothers in the village contribute to a child’s growth through encouragement, presence, and guidance."
      }
    ],
    ctaText: "Sponsor a Child",
    ctaLink: "mailto:zeroemissionsrest@gmail.com?subject=I'd like to sponsor a child!",
    ctaIsMail: true,
    ctaNote: <p className="mt-4 italic">You can support a child’s education today through our Mpoza Hopes Community link.</p>,
    didYouKnow: [
      "Children who stay in school are 70% more likely to escape poverty.",
      "Education lowers future carbon impact by improving livelihood choices.",
      "Rwanda’s literacy rate continues to rise — thanks to community support.",
      "A single year of education can increase lifetime earnings by 10%."
    ]
  }
};

// --- Calendar Components & Helpers ---

const isSameDay = (d1: Date, d2: Date) => {
    return d1.getDate() === d2.getDate() &&
           d1.getMonth() === d2.getMonth() &&
           d1.getFullYear() === d2.getFullYear();
};

const getBlockedDates = () => {
    // Mock blocked dates: 12th, 15th, 16th of current month; 5th, 6th of next month
    const today = new Date();
    const dates = [];
    dates.push(new Date(today.getFullYear(), today.getMonth(), 12));
    dates.push(new Date(today.getFullYear(), today.getMonth(), 15));
    dates.push(new Date(today.getFullYear(), today.getMonth(), 16));
    dates.push(new Date(today.getFullYear(), today.getMonth() + 1, 5));
    dates.push(new Date(today.getFullYear(), today.getMonth() + 1, 6));
    return dates;
};

interface CalendarProps {
    selectedRange: { start: Date | null, end: Date | null };
    onChange: (range: { start: Date | null, end: Date | null }) => void;
    blockedDates: Date[];
}

const Calendar: React.FC<CalendarProps> = ({ selectedRange, onChange, blockedDates }) => {
    const [viewDate, setViewDate] = useState(new Date());

    const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
    const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

    const handlePrevMonth = () => {
        setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1));
    };

    const handleNextMonth = () => {
        setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1));
    };

    const handleDayClick = (day: number) => {
        const clickedDate = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
        
        if (blockedDates.some(d => isSameDay(d, clickedDate))) return;

        let newRange = { ...selectedRange };

        if (!newRange.start || (newRange.start && newRange.end)) {
            // Start new selection (reset if full range exists or nothing selected)
            newRange = { start: clickedDate, end: null };
        } else {
            // Select end date
            if (clickedDate < newRange.start) {
                // If clicked before start, make it the new start
                newRange = { start: clickedDate, end: newRange.start };
            } else {
                newRange = { start: newRange.start, end: clickedDate };
            }
        }
        onChange(newRange);
    };

    const daysInMonth = getDaysInMonth(viewDate.getFullYear(), viewDate.getMonth());
    const startDay = getFirstDayOfMonth(viewDate.getFullYear(), viewDate.getMonth());
    const days = [];
    
    // Empty slots for days before start of month
    for (let i = 0; i < startDay; i++) {
        days.push(<div key={`empty-${i}`} className="h-9 w-9"></div>);
    }
    
    // Days of the month
    for (let d = 1; d <= daysInMonth; d++) {
        const date = new Date(viewDate.getFullYear(), viewDate.getMonth(), d);
        const isBlocked = blockedDates.some(bd => isSameDay(bd, date));
        const isSelectedStart = selectedRange.start && isSameDay(selectedRange.start, date);
        const isSelectedEnd = selectedRange.end && isSameDay(selectedRange.end, date);
        const isInRange = selectedRange.start && selectedRange.end && date > selectedRange.start && date < selectedRange.end;

        let className = "h-9 w-9 flex items-center justify-center rounded-full text-sm transition-colors duration-200 ";
        if (isBlocked) {
            className += "text-gray-300 dark:text-gray-600 cursor-not-allowed decoration-slice";
        } else if (isSelectedStart || isSelectedEnd) {
            className += "bg-muted-green text-soft-beige font-bold";
        } else if (isInRange) {
            className += "bg-muted-green/30 dark:bg-muted-green/50 text-deep-green dark:text-soft-beige";
        } else {
            className += "text-deep-green dark:text-soft-beige hover:bg-muted-green/20 dark:hover:bg-muted-green/20 cursor-pointer";
        }

        days.push(
            <div 
                key={d} 
                onClick={() => handleDayClick(d)}
                className={className}
            >
                {d}
            </div>
        );
    }

    const monthNames = ["January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    return (
        <div className="p-4 border border-deep-green/20 dark:border-soft-beige/20 rounded-lg bg-white dark:bg-white/5">
            <div className="flex justify-between items-center mb-4 text-deep-green dark:text-soft-beige">
                <button type="button" onClick={handlePrevMonth} className="p-1 hover:bg-gray-100 dark:hover:bg-white/10 rounded">&lt;</button>
                <span className="font-bold">{monthNames[viewDate.getMonth()]} {viewDate.getFullYear()}</span>
                <button type="button" onClick={handleNextMonth} className="p-1 hover:bg-gray-100 dark:hover:bg-white/10 rounded">&gt;</button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-deep-green/60 dark:text-soft-beige/60 mb-2">
                <div>Su</div><div>Mo</div><div>Tu</div><div>We</div><div>Th</div><div>Fr</div><div>Sa</div>
            </div>
            <div className="grid grid-cols-7 gap-1">
                {days}
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs text-deep-green/70 dark:text-soft-beige/70">
                <div className="w-3 h-3 bg-muted-green rounded-full"></div> Selected
                <div className="w-3 h-3 bg-gray-300 dark:bg-gray-600 rounded-full ml-2"></div> Booked/Unavailable
            </div>
        </div>
    );
};

// --- Booking Modal Component ---

interface BookingModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, title }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
    });
    const [selectedRange, setSelectedRange] = useState<{ start: Date | null, end: Date | null }>({ start: null, end: null });
    const formRef = useRef<HTMLFormElement>(null);

    if (!isOpen) return null;

    const blockedDates = getBlockedDates();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleBooking = (method: 'whatsapp' | 'email') => {
        if (formRef.current && !formRef.current.checkValidity()) {
            formRef.current.reportValidity();
            return;
        }

        if (!selectedRange.start) {
            alert("Please select at least a start date.");
            return;
        }

        const startDateStr = selectedRange.start.toLocaleDateString();
        const endDateStr = selectedRange.end ? selectedRange.end.toLocaleDateString() : 'One Day';
        const dateString = selectedRange.end ? `${startDateStr} to ${endDateStr}` : startDateStr;

        const message = `Hello ZERA Team, I would like to book the "${title}" experience.\n\nName: ${formData.name}\nEmail: ${formData.email}\nDesired Dates: ${dateString}`;
        
        if (method === 'whatsapp') {
            const encodedMessage = encodeURIComponent(message);
            window.open(`https://wa.me/250787711720?text=${encodedMessage}`, '_blank');
        } else {
             const encodedSubject = encodeURIComponent(`Booking Inquiry: ${title}`);
             const encodedBody = encodeURIComponent(message);
             window.location.href = `mailto:zeroemissionsrest@gmail.com?subject=${encodedSubject}&body=${encodedBody}`;
        }
        
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
            <div className="bg-soft-beige dark:bg-deep-green text-deep-green dark:text-soft-beige p-8 rounded-lg max-w-md w-full relative max-h-[90vh] overflow-y-auto border border-deep-green/10 dark:border-soft-beige/10 shadow-xl">
                <button 
                    onClick={onClose}
                    className="absolute top-4 right-4 text-2xl font-bold hover:text-muted-green transition-colors"
                >
                    &times;
                </button>
                <h3 className="text-2xl font-bold mb-6">Book Your Experience</h3>
                <form ref={formRef} className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                    <div>
                        <label htmlFor="name" className="block text-sm font-semibold mb-1">Full Name</label>
                        <input 
                            type="text" 
                            id="name"
                            name="name" 
                            required
                            value={formData.name} 
                            onChange={handleChange} 
                            className="w-full p-3 rounded bg-white dark:bg-white/10 border border-deep-green/20 dark:border-soft-beige/20 focus:outline-none focus:border-muted-green"
                            placeholder="Your Name"
                        />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-semibold mb-1">Email Address</label>
                        <input 
                            type="email" 
                            id="email"
                            name="email" 
                            required
                            value={formData.email} 
                            onChange={handleChange} 
                            className="w-full p-3 rounded bg-white dark:bg-white/10 border border-deep-green/20 dark:border-soft-beige/20 focus:outline-none focus:border-muted-green"
                            placeholder="your@email.com"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold mb-1">Select Dates</label>
                        <Calendar 
                            selectedRange={selectedRange} 
                            onChange={setSelectedRange} 
                            blockedDates={blockedDates}
                        />
                         <p className="text-xs mt-2 opacity-70">
                            {selectedRange.start ? 
                                `Selected: ${selectedRange.start.toLocaleDateString()} ${selectedRange.end ? ' - ' + selectedRange.end.toLocaleDateString() : ''}` : 
                                'Please select a date from the calendar.'}
                        </p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 pt-4">
                        <button 
                            type="button"
                            onClick={() => handleBooking('whatsapp')}
                            className="bg-[#25D366] hover:bg-[#128C7E] text-white font-bold py-3 px-4 rounded transition-colors flex items-center justify-center gap-2"
                        >
                            <span>WhatsApp</span>
                        </button>
                         <button 
                            type="button"
                            onClick={() => handleBooking('email')}
                            className="bg-deep-green hover:bg-muted-green dark:bg-muted-green dark:hover:bg-darker-muted-green text-soft-beige font-bold py-3 px-4 rounded transition-colors"
                        >
                            Email
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

// --- Main FocusAreaDetails Component ---

interface FocusAreaDetailsProps {
    id: FocusAreaId;
    onNavigate: (view: ViewState) => void;
}

const FocusAreaDetails: React.FC<FocusAreaDetailsProps> = ({ id, onNavigate }) => {
  const content = contentData[id];
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [id]);

  if (!content) return <div>Content not found</div>;

  // Determine next program for bottom-right FAB
  const order: FocusAreaId[] = ['tourism', 'women', 'education'];
  const currentIndex = order.indexOf(id);
  const nextId = order[(currentIndex + 1) % order.length];

  return (
    <div className="bg-soft-beige dark:bg-deep-green text-deep-green dark:text-soft-beige min-h-screen pb-20 transition-colors duration-300">
      {/* Hero Header */}
      <div className="bg-deep-green text-soft-beige py-20 px-6 md:px-12 text-center relative overflow-hidden">
         {/* Decorative circle */}
         <div className="absolute top-0 left-0 w-64 h-64 bg-muted-green/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
         <div className="relative z-10 max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{content.title}</h1>
            <p className="text-xl md:text-2xl font-medium opacity-90">{content.subtitle}</p>
         </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 py-12 max-w-5xl">
        {/* Intro */}
        <div className="mb-16">
            {content.intro.map((para, idx) => (
                <p key={idx} className="text-lg md:text-xl leading-relaxed mb-6 border-l-4 border-muted-green pl-6">
                    {para}
                </p>
            ))}
        </div>

        {/* Main Section (Optional) */}
        {content.mainSectionTitle && content.mainSectionContent && (
            <div className="mb-16 bg-white dark:bg-white/5 p-8 rounded-xl shadow-sm border border-deep-green/5 dark:border-soft-beige/5">
                <h2 className="text-3xl font-bold mb-6 text-muted-green">{content.mainSectionTitle}</h2>
                <div className="space-y-4">
                    {content.mainSectionContent.map((para, idx) => (
                        <p key={idx} className="text-lg leading-relaxed">{para}</p>
                    ))}
                </div>
            </div>
        )}

        {/* Features / How It Works */}
        <div className="mb-16">
            <h2 className="text-3xl font-bold mb-10 text-center">{content.featuresTitle}</h2>
            <div className="grid md:grid-cols-3 gap-8">
                {content.features.map((feature, idx) => (
                    <div key={idx} className="bg-deep-green text-soft-beige p-8 rounded-lg shadow-lg hover:transform hover:-translate-y-1 transition-transform duration-300">
                        <div className="w-12 h-12 bg-muted-green rounded-full flex items-center justify-center text-xl font-bold mb-6">
                            {idx + 1}
                        </div>
                        <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                        <p className="opacity-90 leading-relaxed">{feature.description}</p>
                    </div>
                ))}
            </div>
        </div>

        {/* Call to Action */}
        <div className="text-center py-12 border-t border-b border-deep-green/10 dark:border-soft-beige/10 mb-16">
            <h2 className="text-3xl font-bold mb-8">Take Action Today</h2>
            {content.ctaAction === 'modal' ? (
                 <button 
                    onClick={() => setIsModalOpen(true)}
                    className="inline-block bg-muted-green hover:bg-deep-green text-soft-beige font-bold text-lg py-4 px-10 rounded-full transition-colors duration-300 shadow-lg"
                 >
                    {content.ctaText}
                 </button>
            ) : (
                <a 
                    href={content.ctaLink || '#'}
                    className="inline-block bg-muted-green hover:bg-deep-green text-soft-beige font-bold text-lg py-4 px-10 rounded-full transition-colors duration-300 shadow-lg"
                >
                    {content.ctaText}
                </a>
            )}
            
            {content.ctaNote && (
                <div className="mt-6 max-w-lg mx-auto text-left md:text-center">
                    {content.ctaNote}
                </div>
            )}
        </div>

        {/* Did You Know */}
        <div className="bg-muted-green/10 dark:bg-white/5 p-8 md:p-12 rounded-2xl">
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <span className="text-3xl">💡</span> Did You Know?
            </h3>
            <ul className="grid md:grid-cols-2 gap-6">
                {content.didYouKnow.map((fact, idx) => (
                    <li key={idx} className="flex gap-4 items-start">
                        <span className="text-muted-green font-bold text-xl">•</span>
                        <p className="text-lg">{fact}</p>
                    </li>
                ))}
            </ul>
        </div>
      </div>

       {/* Floating Navigation Buttons */}
       <div className="fixed bottom-6 left-6 z-40">
            <button 
                onClick={() => onNavigate('home')}
                className="bg-deep-green text-soft-beige hover:bg-muted-green p-4 rounded-full shadow-xl transition-all duration-300 flex items-center justify-center border-2 border-soft-beige/20"
                aria-label="Back to Home"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
            </button>
       </div>

       <div className="fixed bottom-6 right-6 z-40">
            <button 
                onClick={() => onNavigate(nextId)}
                className="bg-deep-green text-soft-beige hover:bg-muted-green py-3 px-6 rounded-full shadow-xl transition-all duration-300 flex items-center gap-2 border-2 border-soft-beige/20 font-semibold"
            >
                <span>Next Program</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
            </button>
       </div>

      <BookingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={content.title}
      />
    </div>
  );
};

export default FocusAreaDetails;