import { Card } from "./card.component";

export default function CardPage() {
  return (
    <div className="min-h-screen bg-slate-50 p-10 space-y-10">
      <h1 className="text-lg font-semibold text-slate-800">Card</h1>

      <section className="space-y-3">
        <p className="text-xs font-medium uppercase tracking-widest text-slate-400">Glass (default)</p>
        <div className="w-90">
          <Card
            title="Vendor onboarding"
            subtitle="5 steps to compliance"
          >
            <p className="text-sm text-slate-600">
              Form content goes here. The card adapts padding to its variant scale.
            </p>
          </Card>
        </div>
      </section>

      <section className="space-y-3">
        <p className="text-xs font-medium uppercase tracking-widest text-slate-400">Solid</p>
        <div className="w-90">
          <Card variant="solid" title="Solid card" subtitle="No backdrop blur">
            <p className="text-sm text-slate-600">Body content.</p>
          </Card>
        </div>
      </section>

      <section className="space-y-3">
        <p className="text-xs font-medium uppercase tracking-widest text-slate-400">With footer</p>
        <div className="w-90">
          <Card
            title="Confirmation"
            footer={
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  className="rounded-md border border-slate-200 px-3 py-1.5 text-sm"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="rounded-md bg-emerald-600 px-3 py-1.5 text-sm text-white"
                >
                  Confirm
                </button>
              </div>
            }
          >
            <p className="text-sm text-slate-600">Are you sure you want to continue?</p>
          </Card>
        </div>
      </section>

      <section className="space-y-3">
        <p className="text-xs font-medium uppercase tracking-widest text-slate-400">Header action</p>
        <div className="w-90">
          <Card
            title="Live activity"
            headerAction={
              <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                ● Live
              </span>
            }
          >
            <p className="text-sm text-slate-600">3 events in the last 5 minutes.</p>
          </Card>
        </div>
      </section>

      <section className="space-y-3">
        <p className="text-xs font-medium uppercase tracking-widest text-slate-400">No padding</p>
        <div className="w-90">
          <Card padding="none">
            <div className="bg-slate-100 p-6 text-sm text-slate-600">
              Edge-to-edge content (consumer controls inner spacing).
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
