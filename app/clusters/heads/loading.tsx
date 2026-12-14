export default function ClusterHeadsLoading() {
  return (
    <div className="mx-auto max-w-[1600px] px-5 pb-24 pt-28 sm:px-8 sm:pb-36 sm:pt-32">
      <div className="border-b border-border pb-10">
        <div className="h-14 w-72 animate-pulse bg-muted sm:h-20 sm:w-96" />
        <div className="mt-6 h-5 w-full max-w-xl animate-pulse bg-muted" />
      </div>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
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
