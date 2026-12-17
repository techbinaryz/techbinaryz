export default function CardSkeleton() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
      {[0, 1, 2].map((n) => (
        <div key={n} className="flex flex-col gap-4 animate-pulse">
          <div className="w-full aspect-video rounded-xl bg-slate-200" />
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-lg bg-slate-200 shrink-0" />
            <div className="flex flex-col gap-1 flex-1">
              <div className="h-4 w-1/2 rounded bg-slate-200" />
              <div className="h-3 w-1/3 rounded bg-slate-100" />
            </div>
          </div>
          <div className="space-y-2">
            <div className="h-3 w-full rounded bg-slate-100" />
            <div className="h-3 w-5/6 rounded bg-slate-100" />
            <div className="h-3 w-4/6 rounded bg-slate-100" />
          </div>
        </div>
      ))}
    </div>
  );
}