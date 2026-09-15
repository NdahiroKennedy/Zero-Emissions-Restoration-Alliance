import React, { useEffect, useMemo, useState } from 'react';
import { Gauge, TreePine, Leaf, Users } from 'lucide-react';
import StatTile from '../../components/admin/StatTile';
import HorizontalBarList from '../../components/admin/HorizontalBarList';
import { subscribeToScoreAttempts } from '../../lib/adminData';
import type { ScoreAttempt } from '../../types';

const DURATION_LABELS: Record<string, string> = {
  short: 'Short-haul',
  medium: 'Medium-haul',
  long: 'Long-haul',
};

const CLASS_LABELS: Record<string, string> = {
  economy: 'Economy',
  business: 'Premium/Business',
};

// Fixed CO2 buckets (metric tons) so the distribution reads consistently
// however many attempts have been logged - mirrors the ranges the calculator
// itself produces (short ~0.25-0.45, medium ~0.85-1.53, long ~2.45-4.41).
const CO2_BUCKETS: { label: string; test: (v: number) => boolean }[] = [
  { label: '< 0.5t', test: (v) => v < 0.5 },
  { label: '0.5t - 1t', test: (v) => v >= 0.5 && v < 1 },
  { label: '1t - 2t', test: (v) => v >= 1 && v < 2 },
  { label: '2t - 3t', test: (v) => v >= 2 && v < 3 },
  { label: '3t+', test: (v) => v >= 3 },
];

const AdminScoresPage: React.FC = () => {
  const [scores, setScores] = useState<ScoreAttempt[]>([]);

  useEffect(() => subscribeToScoreAttempts(setScores), []);

  const totalTrees = useMemo(() => scores.reduce((sum, s) => sum + s.treesNeeded, 0), [scores]);
  const totalCo2 = useMemo(() => scores.reduce((sum, s) => sum + s.calculatedCo2, 0), [scores]);
  const totalPassengers = useMemo(() => scores.reduce((sum, s) => sum + s.passengerCount, 0), [scores]);
  const avgTreesPerAttempt = scores.length ? totalTrees / scores.length : 0;

  const durationBreakdown = useMemo(() => {
    const counts: Record<string, number> = { short: 0, medium: 0, long: 0 };
    scores.forEach((s) => { counts[s.flightDuration] = (counts[s.flightDuration] ?? 0) + 1; });
    return Object.entries(counts).map(([key, value]) => ({ label: DURATION_LABELS[key] ?? key, value }));
  }, [scores]);

  const classBreakdown = useMemo(() => {
    const counts: Record<string, number> = { economy: 0, business: 0 };
    scores.forEach((s) => { counts[s.travelClass] = (counts[s.travelClass] ?? 0) + 1; });
    return Object.entries(counts).map(([key, value]) => ({ label: CLASS_LABELS[key] ?? key, value }));
  }, [scores]);

  const co2Distribution = useMemo(
    () => CO2_BUCKETS.map((bucket) => ({ label: bucket.label, value: scores.filter((s) => bucket.test(s.calculatedCo2)).length })),
    [scores]
  );

  // The core "scoring -> tree estimate" conversion: trees needed per flight
  // scale, summed across every logged attempt for that scale.
  const treesByDuration = useMemo(() => {
    const totals: Record<string, number> = { short: 0, medium: 0, long: 0 };
    scores.forEach((s) => { totals[s.flightDuration] = (totals[s.flightDuration] ?? 0) + s.treesNeeded; });
    return Object.entries(totals).map(([key, value]) => ({ label: DURATION_LABELS[key] ?? key, value }));
  }, [scores]);

  return (
    <div id="admin-scores-page" className="flex flex-col gap-10">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-none bg-charcoal-dark border border-muted-green flex items-center justify-center text-sage">
          <Gauge className="w-4 h-4" />
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-sage">Offset Calculator</span>
          <h1 className="font-serif text-2xl font-bold text-soft-beige">Score Insights</h1>
        </div>
      </div>

      <p className="text-xs text-soft-beige/60 font-light leading-relaxed max-w-2xl -mt-6">
        Every visitor who runs the carbon calculator logs one anonymous attempt here - flight scale, sitting class,
        passenger count, estimated CO2, and trees needed. No name, email, or other identifying detail is ever stored.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatTile id="stat-attempts" icon={Gauge} label="Calculator Attempts" value={scores.length.toLocaleString()} />
        <StatTile id="stat-passengers" icon={Users} label="Passengers Modeled" value={totalPassengers.toLocaleString()} />
        <StatTile id="stat-co2" icon={Leaf} label="Total CO2 Modeled" value={`${totalCo2.toFixed(1)}t`} desc={`avg ${(scores.length ? totalCo2 / scores.length : 0).toFixed(2)}t / attempt`} />
        <StatTile id="stat-trees-avg" icon={TreePine} label="Avg Trees / Attempt" value={avgTreesPerAttempt.toFixed(1)} />
      </div>

      {/* The requested "convert scoring into a tree estimate" panel */}
      <div id="tree-estimate-panel" className="bg-charcoal-dark border border-sand/40 rounded-none p-8 flex flex-col gap-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-sage">Overall Estimate</span>
            <h2 className="font-serif text-2xl font-bold text-sand mt-1">Trees Needed to Offset All Attempts</h2>
          </div>
          <div className="text-right">
            <span className="text-4xl font-bold font-mono text-sand block">{totalTrees.toLocaleString()}</span>
            <span className="text-[10px] uppercase tracking-widest text-sage font-bold">Native Saplings</span>
          </div>
        </div>
        <p className="text-xs text-soft-beige/70 leading-relaxed font-light max-w-3xl">
          This is the sum of trees-needed across every logged calculator attempt - a running estimate of tree-planting
          demand generated by site visitors, independent of how many actually go on to sponsor. Use the breakdown below
          to see which flight scale is driving that demand.
        </p>
        <HorizontalBarList id="trees-by-duration-chart" data={treesByDuration} valueFormatter={(v) => `${v.toLocaleString()} trees`} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-forest border border-muted-green rounded-none p-6 sm:p-8">
          <h3 className="font-serif text-lg font-bold text-soft-beige mb-6">By Flight Scale</h3>
          <HorizontalBarList id="scores-duration-chart" data={durationBreakdown} />
        </div>
        <div className="bg-forest border border-muted-green rounded-none p-6 sm:p-8">
          <h3 className="font-serif text-lg font-bold text-soft-beige mb-6">By Sitting Class</h3>
          <HorizontalBarList id="scores-class-chart" data={classBreakdown} color="bg-terracotta" />
        </div>
        <div className="bg-forest border border-muted-green rounded-none p-6 sm:p-8">
          <h3 className="font-serif text-lg font-bold text-soft-beige mb-6">CO2 Score Range</h3>
          <HorizontalBarList id="scores-co2-distribution-chart" data={co2Distribution} color="bg-sage" />
        </div>
      </div>

      <div className="bg-forest border border-muted-green rounded-none overflow-hidden">
        <div className="px-6 sm:px-8 py-5 border-b border-muted-green">
          <h3 className="font-serif text-lg font-bold text-soft-beige">Recent Attempts</h3>
        </div>
        {scores.length === 0 ? (
          <div className="text-xs text-soft-beige/50 font-light py-16 text-center">No calculator attempts logged yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-muted-green text-left text-[10px] uppercase tracking-widest text-sage">
                  <th className="px-6 py-3 font-bold">Scale</th>
                  <th className="px-6 py-3 font-bold">Class</th>
                  <th className="px-6 py-3 font-bold">Passengers</th>
                  <th className="px-6 py-3 font-bold">CO2 (t)</th>
                  <th className="px-6 py-3 font-bold">Trees Needed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-muted-green/30">
                {scores.slice(0, 25).map((s) => (
                  <tr id={`score-row-${s.id}`} key={s.id}>
                    <td className="px-6 py-3 text-soft-beige/80">{DURATION_LABELS[s.flightDuration]}</td>
                    <td className="px-6 py-3 text-soft-beige/80">{CLASS_LABELS[s.travelClass]}</td>
                    <td className="px-6 py-3 font-mono text-soft-beige/80">{s.passengerCount}</td>
                    <td className="px-6 py-3 font-mono text-soft-beige/80">{s.calculatedCo2.toFixed(2)}</td>
                    <td className="px-6 py-3 font-mono font-bold text-sand">{s.treesNeeded}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminScoresPage;
