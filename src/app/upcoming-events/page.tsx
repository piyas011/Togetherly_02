import { Suspense } from "react";
import UpcomingEventsContent from "@/components/upcoming-events/UpcomingEventsContent";

const UpcomingEventsPage = () => {
  return (
    <Suspense
      fallback={
        <section className="min-h-screen bg-gray-50 px-4 py-12 dark:bg-[#111827] sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl animate-pulse space-y-6">
            <div className="mx-auto h-10 w-64 rounded-lg bg-gray-200 dark:bg-gray-700" />
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }, (_, index) => (
                <div
                  key={index}
                  className="h-80 rounded-2xl bg-gray-200 dark:bg-gray-700"
                />
              ))}
            </div>
          </div>
        </section>
      }
    >
      <UpcomingEventsContent />
    </Suspense>
  );
};

export default UpcomingEventsPage;
