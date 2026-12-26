import EventCardSkeleton from "@/components/home/skeleton/EventCardSkeleton";
import EventGallerySkeleton from "@/components/home/skeleton/EventGallerySkeleton";
import HeroSkeleton from "@/components/home/skeleton/HeroSkeleton";

export default function Loading() {
  return (
    <section className="container mx-auto mt-10">
      {/* Hero Section - Keep visible */}
      {/* <div className="mb-10">
        <div className="h-4 w-32 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
        <div className="mt-4 h-10 w-72 max-w-full animate-pulse rounded-lg bg-gray-200 dark:bg-gray-700" />
        <div className="mt-4 h-4 w-full max-w-xl animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
      </div> */}
      <HeroSkeleton />

      {/* Event Cards Skeleton */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <EventCardSkeleton key={index} />
        ))}
      </div>
      {/* Event Gallery Skeleton */}
      <EventGallerySkeleton />
    </section>
  );
}
