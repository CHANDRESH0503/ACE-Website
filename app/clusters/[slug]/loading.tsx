export default function ClusterDetailLoading() {
  return (
    <div className="mx-auto max-w-[1600px] px-5 pb-24 pt-24 sm:px-8 sm:pb-36 sm:pt-28">
      <div className="mb-10 flex items-center justify-between border-b border-border pb-6">
        <div className="h-4 w-32 animate-pulse bg-muted" />
        <div className="h-4 w-16 animate-pulse bg-muted" />
      </div>
      <div className="grid gap-10 border-b border-border pb-16 lg:grid-cols-12 lg:items-center">
        <div className="space-y-6 lg:col-span-7">
          <div className="size-16 animate-pulse rounded-full bg-muted" />
          <div className="h-16 w-80 animate-pulse bg-muted sm:h-24" />
          <div className="h-20 w-full max-w-xl animate-pulse bg-muted" />
        </div>
        <div className="lg:col-span-5">
          <div className="aspect-square w-full max-w-md animate-pulse bg-muted lg:ml-auto" />
        </div>
      </div>
      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="border border-border">
            <div className="aspect-[4/5] w-full animate-pulse bg-muted" />
            <div className="space-y-3 border-t border-border p-5">
              <div className="h-3 w-24 animate-pulse bg-muted" />
              <div className="h-6 w-40 animate-pulse bg-muted" />
              <div className="h-3 w-20 animate-pulse bg-muted" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
