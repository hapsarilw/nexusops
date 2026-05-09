import { MetricCard } from "./metric-card.component";

export default function MetricCardPage() {
  return (
    <div className="min-h-screen bg-slate-50 p-10 space-y-10">
      <h1 className="text-lg font-semibold text-slate-800">MetricCard</h1>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-widest text-slate-400">Number — up</p>
          <MetricCard
            label="Active vendors"
            value={4250}
            previousValue={4180}
            format="number"
            sparklineData={[4100, 4150, 4180, 4200, 4220, 4250]}
          />
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-widest text-slate-400">Hours — down is good</p>
          <MetricCard
            label="Avg onboarding"
            value={47.5}
            previousValue={52.3}
            format="hours"
            sparklineData={[55, 53, 52, 50, 48, 47.5]}
          />
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-widest text-slate-400">Percent</p>
          <MetricCard
            label="SLA compliance"
            value={96.4}
            previousValue={95.8}
            format="percent"
            sparklineData={[95, 95.5, 95.8, 96.1, 96.4]}
          />
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-widest text-slate-400">Currency</p>
          <MetricCard
            label="MRR"
            value={184_200}
            previousValue={172_500}
            format="currency"
            sparklineData={[170_000, 172_500, 175_300, 180_100, 184_200]}
          />
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-widest text-slate-400">Number — down</p>
          <MetricCard
            label="Total shipments"
            value={4520}
            previousValue={4830}
            format="number"
            sparklineData={[4830, 4720, 4610, 4580, 4520]}
          />
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-widest text-slate-400">Loading</p>
          <MetricCard
            label="Loading…"
            value={0}
            previousValue={0}
            format="number"
            sparklineData={[]}
            isLoading
          />
        </div>
      </div>
    </div>
  );
}
