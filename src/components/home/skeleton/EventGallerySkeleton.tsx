import { ArrowUpRight, MapPin } from "lucide-react";

function GalleryCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-card shadow-sm dark:border-gray-700">
      {/* Image Skeleton */}
      <div className="relative h-64 animate-pulse bg-gray-200 dark:bg-gray-800">
        <div className="absolute left-4 top-4 h-7 w-24 rounded-full bg-gray-300 dark:bg-gray-700" />
      </div>

      {/* Content Skeleton */}
      <div className="space-y-4 p-5">
        {/* Title */}
        <div className="h-5 w-3/4 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />

        {/* Location */}
        <div className="flex items-center gap-2">
          <MapPin
            size={16}
            className="shrink-0 text-gray-300 dark:text-gray-600"
          />
          <div className="h-3.5 w-32 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
        </div>
      </div>
    </div>
  );
}

export default function EventGallerySkeleton() {
  return (
    <section className="bg-background py-10 md:py-15">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="w-full max-w-2xl">
            {/* Badge */}
            <div className="h-4 w-28 animate-pulse rounded bg-emerald-100 dark:bg-emerald-950" />

            {/* Heading */}
            <div className="mt-4 h-9 w-80 max-w-full animate-pulse rounded-lg bg-gray-200 md:h-10 dark:bg-gray-700" />

            {/* Description */}
            <div className="mt-5 space-y-3">
              <div className="h-4 w-full max-w-xl animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
              <div className="h-4 w-4/5 max-w-md animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
            </div>
          </div>

          {/* Explore Events Link */}
          <div className="flex items-center gap-2">
            <div className="h-4 w-28 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
            <ArrowUpRight
              size={18}
              className="text-gray-300 dark:text-gray-600"
            />
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {Array.from({ length: 6 }).map((_, index) => (
            <GalleryCardSkeleton key={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
