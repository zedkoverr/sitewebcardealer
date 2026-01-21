export function VehicleSkeleton() {
  return (
    <div className="card animate-pulse overflow-hidden">
      <div className="h-48 w-full bg-slate-200 dark:bg-slate-800" />
      <div className="space-y-3 p-4">
        <div className="h-4 w-24 rounded bg-slate-200 dark:bg-slate-800" />
        <div className="space-y-2">
          <div className="h-5 w-40 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-3 w-32 rounded bg-slate-200 dark:bg-slate-800" />
        </div>
        <div className="flex items-center justify-between">
          <div className="h-6 w-20 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-4 w-16 rounded bg-slate-200 dark:bg-slate-800" />
        </div>
        <div className="h-9 w-full rounded-xl bg-slate-200 dark:bg-slate-800" />
      </div>
    </div>
  );
}
