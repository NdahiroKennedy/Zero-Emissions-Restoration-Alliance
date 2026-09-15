import React from 'react';

export interface BarDatum {
  label: string;
  value: number;
}

interface HorizontalBarListProps {
  id: string;
  data: BarDatum[];
  valueFormatter?: (value: number) => string;
  color?: string;
  emptyLabel?: string;
}

// A single-series magnitude chart (counts/sums per category) rendered as thin
// horizontal bars with direct value labels. Since it's one series, no legend
// is needed - the section heading names it. Kept rounded-none to match the
// rest of the site's operational pages instead of the softer marketing UI.
const HorizontalBarList: React.FC<HorizontalBarListProps> = ({
  id,
  data,
  valueFormatter = (v) => v.toLocaleString(),
  color = 'bg-sand',
  emptyLabel = 'No data yet',
}) => {
  if (data.length === 0 || data.every((d) => d.value === 0)) {
    return (
      <div id={id} className="text-xs text-soft-beige/50 font-light py-6 text-center border border-dashed border-muted-green">
        {emptyLabel}
      </div>
    );
  }

  const max = Math.max(1, ...data.map((d) => d.value));

  return (
    <div id={id} className="flex flex-col gap-4">
      {data.map((d) => {
        const pct = Math.max(2, Math.round((d.value / max) * 100));
        return (
          <div key={d.label} className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-xs gap-3">
              <span className="font-bold uppercase tracking-wide text-soft-beige/80">{d.label}</span>
              <span className="font-mono font-bold text-sand shrink-0">{valueFormatter(d.value)}</span>
            </div>
            <div className="h-2.5 bg-charcoal-dark border border-muted-green/60 w-full">
              <div className={`h-full ${color}`} style={{ width: `${pct}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default HorizontalBarList;
