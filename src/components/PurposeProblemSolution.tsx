import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, CheckCircle, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';

const PurposeProblemSolution: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'problem' | 'solution'>('problem');

  const challenges = [
    {
      title: 'Global Aviation Carbon Burn',
      detail: 'Flight commutes to scenic destinations like Rwanda release heavy greenhouse emissions that fuel climate change and speed habitat erosion.',
      metric: 'Over 800M+ tons CO2 released globally by flights yearly.'
    },
    {
      title: 'Economic Leakage in Travel',
      detail: 'Up to 90% of money spent on traditional premium tours leaks out of local communities and back to global operators, leaving indigenous hosts economically vulnerable.',
      metric: 'Only $5 of every $100 spent stays in local rural communities.'
    },
    {
      title: 'Critical Buffer Zone Deforestation',
      detail: 'Expanding agricultural pressure often forces rural farmers to encroach into fragile old-growth buffers around Volcanoes and Nyungwe forests, disturbing wildlife.',
      metric: 'Over 12% buffer zone forest canopy lost in the last two decades.'
    }
  ];

  const solutions = [
    {
      title: 'Agroforestry and Stewardship',
      detail: 'Instead of locking out local citizens, ZERA pays farmers recurring ecosystem service stipends to integrate native carbon-capturing trees amongst coffee plots.',
      metric: '142,500+ native buffer trees successfully planted and monitored.'
    },
    {
      title: 'Direct Cooperative Economics',
      detail: 'ZERA routes traveler payments straight to certified village women-led cooperatives (handicrafts, organic coffee, slow honey) with zero middle agents.',
      metric: '100% direct payouts, achieving a 2.5x village income growth rate.'
    },
    {
      title: 'Carbon-Free Travel Itineraries',
      detail: 'We build entire itineraries using electric-bike, hiking, and canoeing tracks, staying at certified sustainable homestays that save fossil fuels.',
      metric: 'Zero-carbon tours preserving nature while building authentic linkages.'
    }
  ];

  return (
    <section id="purpose-section" className="py-24 bg-deep-green text-soft-beige">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          {/* Left Column Text introduction */}
          <div className="lg:col-span-2">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-soft-beige leading-tight">
              Flipping the script on <span className="text-sand">global travel</span>.
            </h2>
            <p className="text-sm text-soft-beige/80 leading-relaxed mt-6 font-light">
              We believe a journey shouldn’t just take pictures; it should heal the soil it walks on and empower the hands that welcome you. Discover the systemic challenges of international tourism, and how ZERA builds the solution.
            </p>

            {/* Quick Toggle Controls */}
            <div id="tab-controls" className="flex bg-forest border border-muted-green rounded-none p-1 mt-8 max-w-xs">
              <button
                id="toggle-problem-tab"
                onClick={() => setActiveTab('problem')}
                className={`flex-1 py-2 rounded-none text-[10px] font-semibold uppercase tracking-widest transition-all cursor-pointer ${
                  activeTab === 'problem'
                    ? 'bg-muted-green text-soft-beige border border-sand/30 shadow-md'
                    : 'text-sage hover:text-soft-beige hover:bg-soft-beige/[0.04]'
                }`}
              >
                The problem
              </button>
              <button
                id="toggle-solution-tab"
                onClick={() => setActiveTab('solution')}
                className={`flex-1 py-2 rounded-none text-[10px] font-semibold uppercase tracking-widest transition-all cursor-pointer ${
                  activeTab === 'solution'
                    ? 'bg-sand/10 text-sand border border-sand/30 shadow-md'
                    : 'text-sage hover:text-soft-beige hover:bg-soft-beige/[0.04]'
                }`}
              >
                Our solution
              </button>
            </div>
          </div>

          {/* Right Column Interactive Dynamic List */}
          <div className="lg:col-span-3">
            <div id="tab-content-container" className="relative min-h-[420px] bg-forest border border-muted-green rounded-none p-8 sm:p-10">
              <AnimatePresence mode="wait">
                {activeTab === 'problem' ? (
                  <motion.div
                    id="problem-panel"
                    key="problem"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col gap-8"
                  >
                    <div className="flex items-center gap-3 border-b border-muted-green/40 pb-4">
                      <AlertCircle className="w-5 h-5 text-[#FF453A] shrink-0" strokeWidth={1.25} />
                      <h3 className="text-base font-semibold tracking-tight text-soft-beige">Sustained Tourism Inequities</h3>
                    </div>

                    <div className="flex flex-col gap-6">
                      {challenges.map((challenge, i) => (
                        <div id={`challenge-item-${i}`} key={i} className="flex gap-4 items-start bg-charcoal-dark hover:bg-darker-muted-green p-4 rounded-none border border-muted-green transition-all duration-300">
                          <span className="text-xs font-semibold font-mono text-[#FF453A] bg-[#FF453A]/10 px-2.5 py-1 rounded-none shrink-0 border border-[#FF453A]/20">
                            0{i + 1}
                          </span>
                          <div>
                            <h4 className="font-semibold text-soft-beige text-sm tracking-tight">{challenge.title}</h4>
                            <p className="text-xs text-soft-beige/70 mt-1 leading-relaxed font-light">{challenge.detail}</p>
                            <span className="inline-block text-[9px] uppercase tracking-wider font-mono text-[#FF453A] mt-2 font-semibold bg-[#FF453A]/5 border border-[#FF453A]/20 px-2 py-0.5 rounded-none">{challenge.metric}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    id="solution-panel"
                    key="solution"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col gap-8"
                  >
                    <div className="flex items-center gap-3 border-b border-muted-green pb-4">
                      <CheckCircle className="w-5 h-5 text-sand shrink-0" strokeWidth={1.25} />
                      <h3 className="text-base font-semibold tracking-tight text-soft-beige">ZERA Regenerative Model</h3>
                    </div>

                    <div className="flex flex-col gap-6">
                      {solutions.map((sol, i) => (
                        <div id={`solution-item-${i}`} key={i} className="flex gap-4 items-start bg-charcoal-dark hover:bg-darker-muted-green p-4 rounded-none border border-muted-green transition-all duration-300">
                          <span className="text-xs font-semibold font-mono text-sand bg-sand/10 px-2 py-1 rounded-none w-8 text-center shrink-0 border border-sand/20">
                            ✓{i + 1}
                          </span>
                          <div>
                            <h4 className="font-semibold text-soft-beige text-sm tracking-tight">{sol.title}</h4>
                            <p className="text-xs text-soft-beige/70 mt-1 leading-relaxed font-light">{sol.detail}</p>
                            <span className="inline-block text-[9px] uppercase tracking-wider font-mono text-sand mt-2 font-semibold bg-sand/5 border border-sand/20 px-2 py-0.5 rounded-none">{sol.metric}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PurposeProblemSolution;
