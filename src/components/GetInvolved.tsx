import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { TreePine, CalendarCheck, FileBadge, ArrowRight } from 'lucide-react';

const GetInvolved: React.FC = () => {
  const options = [
    {
      icon: TreePine,
      title: 'Plant a Native Tree',
      description: 'Calculate your airline emission score and sponsor corresponding native agroforestry canopies alongside carbon-neutral rural farmers.',
      btnLabel: 'Launch Carbon Calculator',
      route: '/get-involved?tab=calculator'
    },
    {
      icon: CalendarCheck,
      title: 'Book a Zero-Carbon Tour',
      description: 'Ride e-bikes, stay inside local homestays, weave Agaseke bowls, and experience old growth forests on foot without fuel burns.',
      btnLabel: 'Book Eco-Journeys',
      route: '/get-involved?tab=tours'
    },
    {
      icon: FileBadge,
      title: 'Volunteer & Coordinate',
      description: 'Contribute digital English tutoring, assist local cooperative banking operations, or teach plastic-free village workshops.',
      btnLabel: 'Apply as Volunteer',
      route: '/get-involved?tab=volunteer'
    }
  ];

  return (
    <section id="get-involved-preview-section" className="py-24 bg-charcoal-dark border-y border-muted-green/10">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-soft-beige">
            How you can <span className="text-sand">give back</span>.
          </h2>
          <p className="text-sm text-soft-beige/70 mt-4 leading-relaxed font-light">
            ZERA doesn't ask for charity; we construct mutually sovereign exchanges where traveler investments buy deep connection, cleaner air, and localized village economic independence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {options.map((opt, i) => (
            <motion.div
              id={`get-involved-card-${opt.title.toLowerCase().replace(/ /g, '-')}`}
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-forest/15 backdrop-blur-sm border border-muted-green/25 p-8 rounded-3xl flex flex-col justify-between group hover:border-sand/40 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
            >
              <div>
                <div className="w-10 h-10 bg-forest rounded-xl border border-muted-green/30 flex items-center justify-center text-sand mb-6">
                  <opt.icon className="w-5 h-5 text-sage" />
                </div>

                <h3 className="font-serif text-lg font-bold text-soft-beige group-hover:text-sand transition-colors">
                  {opt.title}
                </h3>
                <p className="text-xs text-soft-beige/75 leading-relaxed mt-3 font-light">
                  {opt.description}
                </p>
              </div>

              <div className="mt-8">
                <Link
                  id={`get-involved-cta-link-${i}`}
                  to={opt.route}
                  className="w-full text-center py-3 rounded-xl border border-muted-green/30 text-soft-beige hover:border-sand/40 bg-forest/20 hover:bg-forest/60 text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  {opt.btnLabel} <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GetInvolved;
