import { CalendarDays, MapPin } from "lucide-react";

const EventCardSkeleton = () => {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-[#1F2937]">
      {/* Image Skeleton */}
      <div className="relative h-56 animate-pulse bg-gray-200 dark:bg-gray-700">
        <div className="absolute left-4 top-4 h-7 w-20 rounded-full bg-gray-300 dark:bg-gray-600" />
      </div>

      {/* Content Skeleton */}
      <div className="flex flex-1 flex-col p-5 pb-4 sm:p-6 sm:pb-4">
        {/* Date */}
        <div className="mb-4 flex items-center gap-2">
          <CalendarDays
            size={16}
            className="text-gray-300 dark:text-gray-600"
          />
          <div className="h-4 w-28 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
        </div>

        {/* Title */}
        <div className="mb-3 space-y-2">
          <div className="h-5 w-full animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
          <div className="h-5 w-3/4 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
        </div>

        {/* Description */}
        <div className="space-y-2">
          <div className="h-3 w-full animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
          <div className="h-3 w-5/6 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
        </div>

        {/* Location */}
        <div className="mt-auto flex items-center gap-2 pt-4">
          <MapPin size={15} className="text-gray-300 dark:text-gray-600" />
          <div className="h-3 w-32 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between gap-3 border-t border-gray-100 p-5 pt-4 dark:border-gray-700 sm:px-6">
        {/* Organizer */}
        <div className="flex min-w-0 items-center gap-3">
          <div className="size-10 shrink-0 animate-pulse rounded-full bg-gray-200 dark:bg-gray-700" />

          <div className="min-w-0 space-y-2">
            <div className="h-3.5 w-24 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
            <div className="h-3 w-16 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
          </div>
        </div>

        {/* Details Button */}
        <div className="h-10 w-20 shrink-0 animate-pulse rounded-lg bg-gray-200 dark:bg-gray-700" />
      </div>
    </article>
  );
};

export default EventCardSkeleton;
