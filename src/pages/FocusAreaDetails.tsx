import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { FOCUS_AREAS, isVideoSrc } from '../data';
import { FocusAreaId } from '../types';
import { TreePine, Heart, Bike, GraduationCap, CheckCircle, Sparkles, ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const iconMap: { [key: string]: React.ComponentType<any> } = {
  TreePine: TreePine,
  Heart: Heart,
  Bike: Bike,
  GraduationCap: GraduationCap
};

const FocusAreaDetails: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as FocusAreaId) || 'biodiversity-restoration';
  const [activeTab, setActiveTab ] = useState<FocusAreaId>(initialTab);

  // Sync state with URL search params changes
  useEffect(() => {
    const tabParam = searchParams.get('tab') as FocusAreaId;
    if (tabParam && FOCUS_AREAS.some(a => a.id === tabParam)) {
      setActiveTab(tabParam);
    }
    // Head to top of page when tab is explicitly toggled or loaded
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [searchParams]);

  const handleTabChange = (id: FocusAreaId) => {
    setActiveTab(id);
    setSearchParams({ tab: id });
  };

  const activeData = FOCUS_AREAS.find((area) => area.id === activeTab) || FOCUS_AREAS[0];
  const IconComponent = iconMap[activeData.icon] || TreePine;

  // Admin-added projects (see /admin/projects) layered on top of the static
  // list above, so new ones show up here without a code change.
  const { projects } = useAuth();
  const dynamicProjects = projects.filter((p) => p.focusAreaId === activeData.id);

  return (
    <div id="focus-details-page" className="min-h-screen pt-28 bg-deep-green text-soft-beige">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sage mb-8">
          <Link id="breadcrumb-home-link" to="/" className="hover:text-sand transition-colors">Home</Link>
          <span>/</span>
          <span className="text-sand">Our Work</span>
        </div>

        {/* Page title Intro */}
        <div className="mb-12 max-w-2xl">
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-soft-beige">
            Our Key <span className="text-sand font-light">Pillars of Action</span>
          </h1>
          <p className="text-sm text-soft-beige/70 mt-3 leading-relaxed font-light">
            We deliver targeted ecological development across four core branches. Click any tab below to review active projects and success statistics from the ground.
          </p>
        </div>

        {/* Tab Selection Header */}
        <div id="tab-headers-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 bg-charcoal-dark p-2 border border-muted-green rounded-none mb-16">
          {FOCUS_AREAS.map((area) => {
            const TabIcon = iconMap[area.icon] || TreePine;
            const isActive = area.id === activeTab;
            return (
              <button
                id={`tab-select-btn-${area.id}`}
                key={area.id}
                onClick={() => handleTabChange(area.id)}
                className={`py-4 px-6 rounded-none text-left border flex items-center gap-3 transition-all cursor-pointer ${
                  isActive
                    ? 'bg-forest border-sand text-sand shadow-lg font-bold'
                    : 'bg-transparent border-transparent hover:bg-forest/40 text-soft-beige/85'
                }`}
              >
                <TabIcon className={`w-5 h-5 shrink-0 ${isActive ? 'text-sand' : 'text-sage'}`} />
                <span className="text-xs font-semibold tracking-wider uppercase leading-snug">{area.title}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Program Showcase Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            id={`program-content-card-${activeData.id}`}
            key={activeData.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-start"
          >
            {/* Left Column Detailed Description */}
            <div className="lg:col-span-7 flex flex-col gap-8">
              <div>
                <h2 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight text-soft-beige leading-tight">
                  {activeData.title}
                </h2>
                
                <p className="text-sm sm:text-base text-soft-beige/80 leading-relaxed font-light mt-6">
                  {activeData.longDescription}
                </p>
              </div>

              {/* Active Projects checklist */}
              {/* <div>
                <h3 className="text-sm font-bold tracking-widest uppercase text-sand border-b border-muted-green/25 pb-2 mb-4">
                  Active Projects
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeData.projects.map((proj, i) => (
                    <div
                      id={`project-item-${activeData.id}-${i}`}
                      key={i}
                      className="flex gap-2.5 items-center bg-charcoal-dark border border-muted-green p-3.5 rounded-none text-xs hover:border-sand transition-colors"
                    >
                      <CheckCircle className="w-4 h-4 text-sage shrink-0" />
                      <span className="font-medium text-soft-beige/90">{proj}</span>
                    </div>
                  ))}
                  {dynamicProjects.map((proj) => (
                    <div
                      id={`project-item-${activeData.id}-${proj.id}`}
                      key={proj.id}
                      title={proj.description}
                      className="flex gap-2.5 items-start bg-charcoal-dark border border-sand/40 p-3.5 rounded-none text-xs hover:border-sand transition-colors"
                    >
                      <Sparkles className="w-4 h-4 text-sand shrink-0 mt-0.5" />
                      <div>
                        <span className="font-medium text-soft-beige/90 block">{proj.title}</span>
                        <span className="text-soft-beige/55 text-[11px] font-light leading-relaxed block mt-0.5">{proj.description}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div> */}

              {/* Dynamic Quote and Story Segment */}
              <div id="story-block" className="bg-charcoal-dark border border-l-4 border-l-terracotta border-muted-green rounded-none p-6 sm:p-8 relative">
                <Quote className="absolute right-6 top-6 w-16 h-16 text-muted-green/10" />
                <span className="text-[10px] uppercase tracking-widest font-bold font-mono text-terracotta leading-none block mb-3">Field Story</span>
                
                <blockquote className="text-xs sm:text-sm italic text-soft-beige/85 leading-relaxed relative z-10">
                  "{activeData.stories[0].quote}"
                </blockquote>
                
                <div className="mt-4 flex items-center gap-3">
                  <div className="text-xs leading-none">
                    <span className="font-bold text-soft-beige block">{activeData.stories[0].author}</span>
                    <span className="text-[10px] text-sage block mt-1">{activeData.stories[0].role}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column Graphic & Stats Showcase */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              {/* Image Frame */}
              <div className="rounded-none overflow-hidden shadow-2xl h-[320px] sm:h-[380px] border border-muted-green relative group">
                {isVideoSrc(activeData.secondaryImage) ? (
                  <video
                    id="program-frame-video"
                    src={activeData.secondaryImage}
                    className="w-full h-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                  />
                ) : (
                  <>
                    <img
                      id="program-frame-img"
                      src={activeData.secondaryImage}
                      alt={activeData.title}
                      className="w-full h-full object-cover brightness-90 transition-all duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />
                    <div className="absolute bottom-6 left-6 flex items-center gap-2">
                      <span className="w-2.5 h-2.5 bg-sage rounded-full animate-ping" />
                    </div>
                  </>
                )}
              </div>

              {/* Numeric Ledger Stats */}
              <div className="bg-forest border border-muted-green rounded-none p-6 sm:p-8">
                <h3 className="text-xs font-bold tracking-widest uppercase text-sand border-b border-muted-green/25 pb-2 mb-6">
                  Pillar Milestones
                </h3>

                <div className="flex flex-col gap-4">
                  {activeData.metrics.map((m, mi) => (
                    <div 
                      id={`metric-item-${activeData.id}-${mi}`}
                      key={mi} 
                      className="flex justify-between items-center bg-charcoal-dark p-4 rounded-none border border-muted-green"
                    >
                      <span className="text-xs text-soft-beige/75 font-light">{m.label}</span>
                      <span className="text-sm font-bold text-sand font-mono">{m.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Call-to-action redirect link */}
              <div className="text-center sm:text-right">
                <Link
                  id="program-join-link"
                  to="/get-involved"
                  className="inline-flex items-center gap-2 px-6 py-4 bg-terracotta hover:bg-terracotta/90 text-soft-beige font-bold tracking-wider text-xs uppercase rounded-none transition-colors w-full sm:w-auto justify-center active:scale-95 shadow-md"
                >
                  Support This Work Branch <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default FocusAreaDetails;
export type { FocusAreaId };
