import { StatusIndicator } from "./status-indicator.component";

export default function StatusIndicatorPage() {
  return (
    <div className="min-h-screen bg-slate-50 p-10 space-y-10">
      <h1 className="text-lg font-semibold text-slate-800">StatusIndicator</h1>

      <section className="space-y-3">
        <p className="text-xs font-medium uppercase tracking-widest text-slate-400">All states — md</p>
        <div className="flex flex-col gap-3">
          <StatusIndicator state="fresh" />
          <StatusIndicator state="connected" />
          <StatusIndicator state="stale" />
          <StatusIndicator state="fetching" />
          <StatusIndicator state="reconnecting" />
          <StatusIndicator state="inactive" />
          <StatusIndicator state="error" />
          <StatusIndicator state="disconnected" />
        </div>
      </section>

      <section className="space-y-3">
        <p className="text-xs font-medium uppercase tracking-widest text-slate-400">All states — sm</p>
        <div className="flex flex-col gap-3">
          <StatusIndicator state="fresh" size="sm" />
          <StatusIndicator state="fetching" size="sm" />
          <StatusIndicator state="error" size="sm" />
          <StatusIndicator state="disconnected" size="sm" />
        </div>
      </section>

      <section className="space-y-3">
        <p className="text-xs font-medium uppercase tracking-widest text-slate-400">Label override</p>
        <StatusIndicator state="disconnected" label="Offline" />
      </section>

      <section className="space-y-3">
        <p className="text-xs font-medium uppercase tracking-widest text-slate-400">Dot only (no label)</p>
        <div className="flex gap-4">
          <StatusIndicator state="connected" showLabel={false} />
          <StatusIndicator state="fetching" showLabel={false} />
          <StatusIndicator state="error" showLabel={false} />
        </div>
      </section>
    </div>
  );
}
