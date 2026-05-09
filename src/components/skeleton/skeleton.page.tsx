import { Skeleton } from "./skeleton.component";

export default function SkeletonPage() {
  return (
    <div className="min-h-screen bg-slate-50 p-10 space-y-10">
      <h1 className="text-lg font-semibold text-slate-800">Skeleton</h1>

      <section className="space-y-3">
        <p className="text-xs font-medium uppercase tracking-widest text-slate-400">Rect (default)</p>
        <Skeleton variant="rect" width={320} height={80} />
      </section>

      <section className="space-y-3">
        <p className="text-xs font-medium uppercase tracking-widest text-slate-400">Text — single line</p>
        <Skeleton variant="text" lines={1} width={240} />
      </section>

      <section className="space-y-3">
        <p className="text-xs font-medium uppercase tracking-widest text-slate-400">Text — paragraph</p>
        <div className="w-90">
          <Skeleton variant="text" lines={4} />
        </div>
      </section>

      <section className="space-y-3">
        <p className="text-xs font-medium uppercase tracking-widest text-slate-400">Circle</p>
        <Skeleton variant="circle" width={56} />
      </section>

      <section className="space-y-3">
        <p className="text-xs font-medium uppercase tracking-widest text-slate-400">Card composite</p>
        <div className="w-90">
          <Skeleton variant="card" />
        </div>
      </section>
    </div>
  );
}
