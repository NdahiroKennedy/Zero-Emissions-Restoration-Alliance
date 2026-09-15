import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface StatTileProps {
  id: string;
  icon: LucideIcon;
  label: string;
  value: string;
  desc?: string;
}

// Mirrors the marketing-site stat card (see ImpactCounter.tsx) but flattened
// to rounded-none for the operational admin surfaces.
const StatTile: React.FC<StatTileProps> = ({ id, icon: Icon, label, value, desc }) => (
  <div id={id} className="bg-forest border border-muted-green rounded-none p-6 flex flex-col justify-between gap-4">
    <div className="w-9 h-9 rounded-none bg-charcoal-dark border border-muted-green flex items-center justify-center text-sage">
      <Icon className="w-4 h-4" strokeWidth={1.5} />
    </div>
    <div>
      <span className="text-2xl sm:text-3xl font-bold tracking-tight text-sand font-mono block">{value}</span>
      <h3 className="text-xs font-bold uppercase tracking-wider text-soft-beige mt-2">{label}</h3>
      {desc && <p className="text-[11px] text-soft-beige/60 font-light mt-1">{desc}</p>}
    </div>
  </div>
);

export default StatTile;
