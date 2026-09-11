import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, Check, ChevronDown, ShieldCheck } from 'lucide-react';

const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // FAQ active trackers
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleMessageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && email.trim() && message.trim()) {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSubmitted(true);
        setName('');
        setEmail('');
        setMessage('');
        setTimeout(() => setIsSubmitted(false), 8000);
      }, 1500);
    }
  };

  const faqs = [
    {
      q: 'How does ZERA offset the flight emissions of travelers?',
      a: 'We use verified carbon sequestration matrices. Your estimated emissions are translated into a customized tree-planting quota. We plant indigenous, bird-friendly tree species (like Mahogany, Markhamia, and Bamboo) on agricultural buffer zones and pay local smallholders yearly care wages to guarantee a high tree survival rate (currently 87.4%).'
    },
    {
      q: 'Are the community homestays safe and vetted?',
      a: 'Absolutely. Every homestay is certified by ZERA’s Hospitality Operations Leader, Joselyne Musengimana. We train host families in food safety, room sanitation, and emergency communications, and provide solar stoves. It is incredibly safe, comfortable, and provides deep, authentic cultural immersion.'
    },
    {
      q: 'How much of my travel expenditure goes directly to the local community?',
      a: 'Unlike traditional portals where commissions/margins leak up to 70% of revenues out of host countries, ZERA maintains a direct-ledger model. 100% of the cooperative fees, homestay payouts, and local guiding rates are funneled directly to our partners’ mobile banking wallets with zero intermediary cuts.'
    },
    {
      q: 'What is an "Umuganda" tree planting day?',
      a: 'Rwanda operates a nationwide mandatory community service day on the last Saturday of every month, called "Umuganda". If your safari encompasses this Saturday, you are invited to join local citizens in communal tree planting, water canal clearing, or agricultural support.'
    }
  ];

  return (
    <div id="contact-us-page" className="min-h-screen pt-28 bg-deep-green text-soft-beige">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Breadcrumb Row */}
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sage mb-8">
          <Link id="contact-prev-link" to="/" className="hover:text-sand transition-colors">Home</Link>
          <span>/</span>
          <span className="text-sand">Contact Us</span>
        </div>

        {/* Intro elements */}
        <div className="mb-12 max-w-2xl">
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-soft-beige">
            Let’s start the <span className="text-sand font-light">conversation</span>
          </h1>
          <p className="text-sm text-soft-beige/70 mt-3 leading-relaxed font-light">
            Have questions about custom carbon-neutral packages, volunteering in our student eco-clubs, or supporting female weaving co-ops? Drop us a prompt below, or visit our regional Musanze Eco-Hub.
          </p>
        </div>

        {/* Contact and Form layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-start mt-12 mb-20">
          
          {/* Left Column Information Card Details */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="bg-charcoal-dark border border-muted-green rounded-none p-8 flex flex-col gap-8">
              <span className="text-[10px] uppercase tracking-widest text-sage font-bold border-b border-muted-green pb-1 block">ZERA Offices</span>
              
              <div className="flex flex-col gap-6">
                
                {/* Location Item */}
                <div id="contact-item-location" className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-forest rounded-none border border-muted-green/50 flex items-center justify-center text-sand shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5 text-sage" />
                  </div>
                  <div>
                    <h3 className="font-sans text-sm font-bold text-soft-beige tracking-wide">Musanze Headquarters (Eco-Hub)</h3>
                    <p className="text-xs text-soft-beige/70 leading-relaxed mt-1 font-light">RN4 Highway, Musanze-Kigali Sector, Volcanoes Biosphere, Rwanda</p>
                  </div>
                </div>

                {/* Kigali Representative office */}
                <div id="contact-item-kigali" className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-forest rounded-none border border-muted-green/50 flex items-center justify-center text-sand shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5 text-sage" />
                  </div>
                  <div>
                    <h3 className="font-sans text-sm font-bold text-soft-beige tracking-wide">Kigali Workspace Liaison</h3>
                    <p className="text-xs text-soft-beige/70 leading-relaxed mt-1 font-light">KG 542 Street, Kacyiru Block, Kigali, Rwanda</p>
                  </div>
                </div>

                {/* Direct Communications */}
                <div id="contact-item-phone" className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-forest rounded-none border border-muted-green/50 flex items-center justify-center text-sand shrink-0 mt-0.5">
                    <Phone className="w-5 h-5 text-sage" />
                  </div>
                  <div>
                    <h3 className="font-sans text-sm font-bold text-soft-beige tracking-wide">Direct Operations Call</h3>
                    <p className="text-xs text-soft-beige/70 leading-relaxed mt-1 font-mono font-bold text-sand">+250 784 325 750</p>
                  </div>
                </div>

                {/* Email Address */}
                <div id="contact-item-email" className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-forest rounded-none border border-muted-green/50 flex items-center justify-center text-sand shrink-0 mt-0.5">
                    <Mail className="w-5 h-5 text-sage" />
                  </div>
                  <div>
                    <h3 className="font-sans text-sm font-bold text-soft-beige tracking-wide">Email Desk Address</h3>
                    <p className="text-xs text-soft-beige/70 leading-relaxed mt-1">
                      <a href="mailto:ZeroEmissionRestorationAlliance@gmail.com" className="text-sand underline hover:text-soft-beige transition-colors">ZeroEmissionRestorationAlliance@gmail.com</a>
                    </p>
                  </div>
                </div>

              </div>

              <div className="border-t border-muted-green/20 pt-6 flex items-center gap-2 text-[10px] uppercase tracking-widest text-sage font-bold">
                <Clock className="w-4 h-4 text-sage" /> Response Target: Within 4 Hours
              </div>
            </div>
          </div>

          {/* Right Column Custom Message Form */}
          <div className="lg:col-span-7">
            <div className="bg-forest border border-muted-green rounded-none p-8 sm:p-10">
              {isSubmitted ? (
                <motion.div
                  id="contact-submission-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center flex flex-col items-center gap-6 py-12 animate-fade-in"
                >
                  <div className="w-14 h-14 bg-sage/35 border border-sage rounded-none flex items-center justify-center text-sand">
                    <Check className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-sand">Inquiry Dispatch Logged!</h3>
                    <span className="text-[10px] text-sage font-bold uppercase tracking-wider block mt-1.5">Direct Ledger Reference: #ZE-CS-{Math.floor(Math.random()*(900)+100)}</span>
                  </div>
                  <p className="text-xs text-soft-beige/80 max-w-md leading-relaxed font-light">
                    Hello! We have added your inquiry directly to our dashboard. Our communications lead (Rachel Keza) will write back to your inbox shortly.
                  </p>
                </motion.div>
              ) : (
                <form id="contact-inquiry-submission-form" onSubmit={handleMessageSubmit} className="flex flex-col gap-5">
                  <span className="text-[10px] uppercase tracking-widest text-sage font-bold border-b border-muted-green pb-1 block">Inquiry Dispatch Terminal</span>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-name-field" className="text-[11px] font-bold uppercase tracking-wider text-sage">First & Last Name</label>
                      <input
                        id="contact-name-field"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Betty Mukashema"
                        className="px-4 py-3 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige focus:outline-none"
                        required
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-email-field" className="text-[11px] font-bold uppercase tracking-wider text-sage">Response Email</label>
                      <input
                        id="contact-email-field"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="betty@coop.org"
                        className="px-4 py-3 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige focus:outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-message-field" className="text-[11px] font-bold uppercase tracking-wider text-sage">Message Prompt Describe</label>
                    <textarea
                      id="contact-message-field"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={6}
                      placeholder="Share what program you are interested in sponsoring, coordinate travel plans, or ask about cooperative logistics..."
                      className="px-4 py-3 bg-charcoal-dark border border-muted-green focus:border-sand text-xs rounded-none text-soft-beige focus:outline-none leading-relaxed placeholder-soft-beige/35"
                      required
                    />
                  </div>

                  <button
                    id="contact-submit-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-terracotta hover:bg-terracotta/90 text-soft-beige text-xs font-bold uppercase tracking-wider rounded-none transition-all cursor-pointer shadow-md flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50 mt-4"
                  >
                    {isSubmitting ? 'Securing ledger...' : 'Dispatch Message Prompt'} <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* FAQs Segment Panel Drawer accordion */}
        <div id="contact-faq-block" className="mt-24 mb-20 max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight text-soft-beige">
              Ecosystem <span className="text-sand font-light">FAQs</span>
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {faqs.map((faq, idx) => {
              const isOpen = idx === activeFaq;
              return (
                <div 
                  id={`faq-item-container-${idx}`}
                  key={idx} 
                  className="bg-forest border border-muted-green rounded-none overflow-hidden transition-all duration-300"
                >
                  <button
                    id={`faq-toggle-btn-${idx}`}
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full p-6 text-left flex justify-between items-center gap-4 cursor-pointer focus:outline-none"
                  >
                    <span className="text-sm font-bold text-soft-beige tracking-wide">{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-sage transform transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180 text-sand' : ''}`} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-collapse-panel-${idx}`}
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 text-xs sm:text-sm text-soft-beige/75 leading-relaxed font-light border-t border-muted-green/10 pt-4 bg-obsidian/10">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ContactPage;
