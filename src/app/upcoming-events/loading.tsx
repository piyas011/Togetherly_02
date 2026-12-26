const EventCardSkeleton = () => {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
      {/* Image Skeleton */}
      <div className="h-56 w-full animate-pulse bg-gray-200 dark:bg-gray-700" />

      <div className="space-y-4 p-5">
        {/* Date / Category */}
        <div className="h-4 w-28 animate-pulse rounded-full bg-gray-200 dark:bg-gray-700" />

        {/* Title */}
        <div className="space-y-2">
          <div className="h-6 w-4/5 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
          <div className="h-6 w-2/3 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
        </div>

        {/* Description */}
        <div className="space-y-2">
          <div className="h-4 w-full animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
          <div className="h-4 w-5/6 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
        </div>

        {/* Location */}
        <div className="flex items-center gap-2 pt-2">
          <div className="size-5 animate-pulse rounded-full bg-gray-200 dark:bg-gray-700" />
          <div className="h-4 w-32 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
        </div>

        {/* Organizer / Button */}
        <div className="flex items-center justify-between border-t border-gray-100 pt-4 dark:border-gray-700">
          <div className="h-4 w-24 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
          <div className="h-9 w-24 animate-pulse rounded-lg bg-gray-200 dark:bg-gray-700" />
        </div>
      </div>
    </div>
  );
};

const UpcomingEventsLoading = () => {
  return (
    <section className="min-h-screen bg-gray-50 px-4 py-12 dark:bg-[#111827] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading Skeleton */}
        <div className="mb-10 space-y-4 text-center">
          <div className="mx-auto h-4 w-36 animate-pulse rounded-full bg-gray-200 dark:bg-gray-700" />

          <div className="mx-auto h-10 w-64 max-w-full animate-pulse rounded-lg bg-gray-200 dark:bg-gray-700 sm:h-12 sm:w-80" />

          <div className="mx-auto h-4 w-full max-w-xl animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
          <div className="mx-auto h-4 w-3/4 max-w-md animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
        </div>

        {/* Events Count Skeleton */}
        <div className="mb-6 flex items-center justify-between">
          <div className="h-5 w-32 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
        </div>

        {/* Events Grid Skeleton */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <EventCardSkeleton key={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default UpcomingEventsLoading;
