import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TEAM_MEMBERS } from '../data';
import { TeamMember } from '../types';
import { ChevronDown, Mail, ArrowRight, ArrowLeft } from 'lucide-react';

const Team: React.FC = () => {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  return (
    <section id="team-section" className="py-24 bg-deep-green border-t border-muted-green/10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header content */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-soft-beige">
            Meet the <span className="text-sand">ZERA Team</span>.
          </h2>
          <p className="text-sm text-soft-beige/70 mt-4 leading-relaxed font-light">
            An intersection of native conservation guiding expertise, forestry data analytics, cooperative organization elders, and eco-travel enthusiasts.
          </p>
        </div>

        {/* Responsive Grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TEAM_MEMBERS.map((member) => (
            <motion.div
              id={`team-member-card-${member.id}`}
              key={member.id}
              onClick={() => setSelectedMember(member)}
              layoutId={`card-container-${member.id}`}
              className="bg-forest/15 backdrop-blur-sm border border-muted-green/20 hover:border-sand/40 rounded-3xl p-6 flex flex-col justify-between group transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 cursor-pointer overflow-hidden"
            >
              <div className="flex flex-col items-center text-center">
                
                {/* Profile Image Wrap */}
                <div className="w-28 h-28 rounded-full border-2 border-muted-green/30 group-hover:border-sand/50 p-1.5 bg-forest overflow-hidden mb-6 transition-all duration-300">
                  <img
                    id={`team-avatar-${member.id}`}
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all duration-500 hover:scale-105"
                  />
                </div>

                <h3 className="font-sans text-base font-bold text-soft-beige tracking-wide group-hover:text-sand transition-colors">
                  {member.name}
                </h3>
                <span className="text-xs text-sage font-semibold tracking-wider uppercase mt-1 leading-none">
                  {member.role}
                </span>

                <p className="text-xs text-soft-beige/65 mt-4 line-clamp-2 leading-relaxed font-light px-2">
                  {member.bio}
                </p>
              </div>

              <div className="border-t border-muted-green/10 mt-6 pt-4 flex items-center justify-center gap-1 text-[10px] uppercase font-bold tracking-wider text-sand group-hover:text-soft-beige transition-colors">
                <span>View Full Bio</span>
                <ChevronDown className="w-3.5 h-3.5 transform group-hover:translate-y-0.5 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal Dialog for full bio detail overlay */}
      <AnimatePresence>
        {selectedMember && (
          <div 
            id="team-detail-modal"
            className="fixed inset-0 bg-obsidian/85 backdrop-blur-md z-50 flex items-center justify-center p-6"
            onClick={() => setSelectedMember(null)}
          >
            <motion.div
              id="team-detail-modal-panel"
              layoutId={`card-container-${selectedMember.id}`}
              className="bg-charcoal-dark border border-muted-green/20 rounded-3xl max-w-xl w-full p-8 md:p-10 relative overflow-hidden shadow-2xl flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                id="close-team-modal"
                onClick={() => setSelectedMember(null)}
                className="absolute top-4 right-4 p-2 text-soft-beige/50 hover:text-soft-beige hover:bg-forest/50 rounded-full transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                ✕
              </button>

              <div className="w-32 h-32 rounded-3xl overflow-hidden shadow-2xl shrink-0 border-2 border-sage/40">
                <img
                  id="modal-team-avatar"
                  src={selectedMember.image}
                  alt={selectedMember.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-widest text-sage font-bold block mb-1">Caretaker Bio</span>
                <h3 className="font-serif text-2xl font-bold text-soft-beige">{selectedMember.name}</h3>
                <span className="text-xs text-sand font-bold uppercase tracking-wider block mt-1">{selectedMember.role}</span>
                
                <p className="text-sm text-soft-beige/80 mt-4 leading-relaxed font-light">
                  {selectedMember.bio}
                </p>

                <div className="mt-8 pt-4 border-t border-muted-green/10 flex flex-wrap gap-4 items-center justify-between">
                  <span className="text-[10px] uppercase tracking-widest text-sage font-mono font-bold flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-sage" /> Verified Staff
                  </span>
                  <button
                    id="modal-close-action"
                    onClick={() => setSelectedMember(null)}
                    className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider font-bold text-sand hover:text-soft-beige"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Back to Team
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Team;
