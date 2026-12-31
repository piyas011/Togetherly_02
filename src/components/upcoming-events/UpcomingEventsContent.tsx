import type { Metadata } from "next";

import { CalendarDays } from "lucide-react";
import EventCard from "@/components/home/EventCard";
import { API_BASE_URL } from "@/lib/api";
import { Event } from "@/types/event";

export const metadata: Metadata = {
  title: "Upcoming Events",
};

const UpcomingEventsContent = async () => {
  let upcomingEvents: Event[] = [];

  try {
    const res = await fetch(`${API_BASE_URL}/events`, {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch events (Status: ${res.status})`);
    }

    const events: Event[] = await res.json();
    const today = new Date().toISOString().slice(0, 10);

    // Only show upcoming events
    upcomingEvents = events
      .filter((event) => event.date.slice(0, 10) >= today)
      .sort((a, b) => a.date.localeCompare(b.date));
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "digest" in error &&
      error.digest === "HANGING_PROMISE_REJECTION"
    ) {
      throw error;
    }
    console.error("Error fetching upcoming events:", error);
  }

  return (
    <section className="min-h-screen bg-gray-50 px-4 py-12 dark:bg-[#111827] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-10 text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-[#228B45] dark:text-[#22A052]">
            Make a Difference
          </span>

          <h1 className="mt-3 text-3xl font-extrabold text-gray-900 sm:text-4xl dark:text-gray-50">
            Upcoming Events
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600 dark:text-gray-300">
            Discover meaningful community events and join hands to create a
            positive impact.
          </p>
        </div>

        {/* Events Count */}
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm font-semibold text-gray-600 dark:text-gray-300">
            {upcomingEvents.length} Events Found
          </p>
        </div>

        {/* Events Grid */}
        {upcomingEvents.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {upcomingEvents.map((event, i) => {
              return <EventCard key={i} event={event as never} />;
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-300 py-20 text-center dark:border-gray-700">
            <CalendarDays size={45} className="mx-auto text-gray-400" />

            <h2 className="mt-4 text-xl font-bold text-gray-900 dark:text-gray-100">
              No Upcoming Events
            </h2>

            <p className="mt-2 text-gray-500 dark:text-gray-400">
              There are no upcoming events available right now.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default UpcomingEventsContent;
