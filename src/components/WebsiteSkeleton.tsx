export function WebsiteSkeleton() {
  return (
    <div
      className="min-h-screen w-full bg-ivory text-charcoal"
      aria-busy="true"
      aria-label="Loading The Kaysons Hotel experience"
    >
      {/* Hero Skeleton */}
      <div className="relative flex min-h-[100svh] flex-col justify-between bg-forest-deep px-5 pb-10 pt-6 sm:px-8">
        {/* Navbar Skeleton */}
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="skeleton-shimmer-dark h-11 w-11 rounded-full" />
            <div className="space-y-1.5">
              <div className="skeleton-shimmer-dark h-4 w-32 rounded-sm" />
              <div className="skeleton-shimmer-dark h-2.5 w-24 rounded-sm" />
            </div>
          </div>
          <div className="hidden gap-6 lg:flex">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="skeleton-shimmer-dark h-3 w-16 rounded-sm" />
            ))}
          </div>
          <div className="hidden gap-3 lg:flex">
            <div className="skeleton-shimmer-dark h-9 w-28 rounded-sm" />
            <div className="skeleton-shimmer-dark h-9 w-32 rounded-sm" />
          </div>
        </div>

        {/* Hero Copy Skeleton */}
        <div className="mx-auto my-auto w-full max-w-7xl py-12">
          <div className="max-w-3xl space-y-5">
            <div className="skeleton-shimmer-dark h-3 w-56 rounded-sm" />
            <div className="skeleton-shimmer-dark h-12 w-full max-w-2xl rounded-sm sm:h-16" />
            <div className="skeleton-shimmer-dark h-12 w-4/5 max-w-xl rounded-sm sm:h-16" />
            <div className="skeleton-shimmer-dark h-5 w-full max-w-lg rounded-sm" />
            <div className="flex gap-4 pt-3">
              <div className="skeleton-shimmer-dark h-12 w-44 rounded-sm" />
              <div className="skeleton-shimmer-dark h-12 w-36 rounded-sm" />
            </div>
          </div>
        </div>

        {/* Booking Bar Skeleton */}
        <div className="mx-auto w-full max-w-7xl">
          <div className="grid grid-cols-1 gap-3 rounded-sm border border-gold/25 bg-ivory/95 p-4 sm:grid-cols-2 lg:grid-cols-12">
            <div className="skeleton-shimmer h-12 rounded-sm lg:col-span-3" />
            <div className="skeleton-shimmer h-12 rounded-sm lg:col-span-3" />
            <div className="skeleton-shimmer h-12 rounded-sm lg:col-span-2" />
            <div className="skeleton-shimmer h-12 rounded-sm lg:col-span-2" />
            <div className="skeleton-shimmer h-12 rounded-sm lg:col-span-2" />
          </div>
        </div>
      </div>

      {/* About Split Skeleton */}
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="skeleton-shimmer mx-auto aspect-[3/4] max-w-lg rounded-sm" />
        </div>
        <div className="space-y-5 lg:col-span-6">
          <div className="skeleton-shimmer h-3 w-40 rounded-sm" />
          <div className="skeleton-shimmer h-11 w-4/5 rounded-sm" />
          <div className="skeleton-shimmer h-4 w-full rounded-sm" />
          <div className="skeleton-shimmer h-4 w-11/12 rounded-sm" />
          <div className="skeleton-shimmer h-4 w-4/5 rounded-sm" />
          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="skeleton-shimmer h-16 rounded-sm" />
            <div className="skeleton-shimmer h-16 rounded-sm" />
            <div className="skeleton-shimmer h-16 rounded-sm" />
            <div className="skeleton-shimmer h-16 rounded-sm" />
          </div>
        </div>
      </div>

      {/* Rooms Grid Skeleton */}
      <div className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="skeleton-shimmer mb-10 h-10 w-80 rounded-sm" />
        <div className="grid gap-8 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div
              key={idx}
              className="overflow-hidden rounded-sm border border-cream bg-white p-5 shadow-card"
            >
              <div className="skeleton-shimmer aspect-[4/3] w-full rounded-sm" />
              <div className="mt-5 space-y-3">
                <div className="skeleton-shimmer h-7 w-2/3 rounded-sm" />
                <div className="skeleton-shimmer h-4 w-full rounded-sm" />
                <div className="skeleton-shimmer h-4 w-5/6 rounded-sm" />
                <div className="grid grid-cols-2 gap-3 pt-4">
                  <div className="skeleton-shimmer h-10 rounded-sm" />
                  <div className="skeleton-shimmer h-10 rounded-sm" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

