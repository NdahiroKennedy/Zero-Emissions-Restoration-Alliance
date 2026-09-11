import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { TreePine, Heart, Bike, GraduationCap, ArrowRight } from 'lucide-react';
import { FOCUS_AREAS } from '../data';

const iconMap: { [key: string]: React.ComponentType<any> } = {
  TreePine: TreePine,
  Heart: Heart,
  Bike: Bike,
  GraduationCap: GraduationCap
};

const FocusAreas: React.FC = () => {
  return (
    <section id="focus-areas-section" className="py-24 bg-deep-green border-y border-muted-green/30">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Grid */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-soft-beige">
              Where we focus <span className="text-sand">our energy</span>.
            </h2>
            <p className="text-sm text-soft-beige/60 mt-4 leading-relaxed font-light">
              By working comprehensively across forestry, female cooperative financing, zero-emission logistics, and youth education, we protect Rwandan buffer zones while elevating human sovereignty.
            </p>
          </div>
          <div>
            <Link
              id="view-all-focus-areas-btn"
              to="/focus-areas"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sand hover:text-soft-beige border-b border-sand/40 hover:border-soft-beige pb-1 transition-all"
            >
              Learn about our complete work <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* 2x2 Bento grid layout */}
        <div id="focus-grid" className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {FOCUS_AREAS.map((area, index) => {
            const IconComponent = iconMap[area.icon] || TreePine;
            return (
              <motion.div
                id={`focus-card-${area.id}`}
                key={area.id}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-forest border border-muted-green hover:border-sand p-8 sm:p-10 transition-all duration-300 flex flex-col justify-between hover:shadow-2xl hover:-translate-y-0.5 overflow-hidden rounded-none"
              >
                {/* Background image subtle overlay */}
                <div className="absolute inset-0 z-0 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity duration-300">
                  <img src={area.image} alt="" className="w-full h-full object-cover grayscale" />
                </div>

                <div className="relative z-10">
                  {/* Icon bubble - Corporate sharp style with thin-stroke icon */}
                  <div className="w-12 h-12 rounded-none bg-charcoal-dark border border-muted-green flex items-center justify-center text-sand group-hover:bg-solid group-hover:border-sand/50 transition-all duration-300 mb-8">
                    <IconComponent className="w-5 h-5 text-current" strokeWidth={1.5} />
                  </div>

                  <h3 className="font-sans text-xl sm:text-2xl font-semibold tracking-tight text-soft-beige group-hover:text-sand transition-colors">
                    {area.title}
                  </h3>

                  <p className="text-sm text-soft-beige/70 leading-relaxed font-light mt-4">
                    {area.shortDescription}
                  </p>

                  {/* Program stats preview */}
                  <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-muted-green">
                    {area.metrics.slice(0, 2).map((m, mi) => (
                      <div key={mi} id={`metric-mini-${area.id}-${mi}`}>
                        <div className="text-[10px] text-sage uppercase tracking-widest font-mono font-medium">{m.label}</div>
                        <div className="text-base font-bold text-soft-beige font-mono mt-1">{m.value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative z-10 mt-8 pt-4 flex items-center justify-between">
                  <Link
                    id={`learn-more-link-${area.id}`}
                    to={`/focus-areas?tab=${area.id}`}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sand group-hover:text-soft-beige transition-colors"
                  >
                    Explore active projects <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" strokeWidth={1.5} />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FocusAreas;
