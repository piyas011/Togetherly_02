import { Suspense } from "react";
import { notFound } from "next/navigation";

import { API_BASE_URL } from "@/lib/api";
import EditEventForm from "@/components/events/EditEventForm";
import { Event } from "@/types/event";
import { getTokenFromServer } from "@/lib/getTokenFromServer";

async function EditEventContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let event: Event;

  try {
    const token = await getTokenFromServer();
    const response = await fetch(`${API_BASE_URL}/events/${id}`, {
      headers: {
        authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });
    if (!response.ok) notFound();
    event = (await response.json()) as Event;
  } catch {
    notFound();
  }

  return <EditEventForm event={event} />;
}

export default function EditEventPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen py-16 text-center text-muted-foreground">
          Loading event...
        </main>
      }
    >
      <EditEventContent params={params} />
    </Suspense>
  );
}
