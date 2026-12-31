"use client";

import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";
import { API_BASE_URL } from "@/lib/api";
import { getTokenFromClient } from "@/lib/getTokenFromClient";

interface Event {
  _id: string;
  image: string;
  title: string;
  category: string;
  location: string;
  date: string;
  description: string;
  organizer: string;
  avatar: string;
  role: string;
  organizerId: string;
  participants: number | string;
  maxParticipants: number | string;
}
interface User {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  email: string;
  emailVerified: boolean;
  name: string;
  image?: string | null | undefined;
}
type Registration = { event?: { _id?: string; id?: string } | string };

const JoinEventButton = ({
  isFull,
  event,
  user,
}: {
  event: Event;
  isFull: boolean;
  user: User;
}) => {
  const router = useRouter();
  const [joined, setJoined] = useState(false);
  const [checking, setChecking] = useState(true);
  const [joining, setJoining] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const checkRegistration = async () => {
      try {
        const token = await getTokenFromClient();
        const response = await fetch(
          `${API_BASE_URL}/joined-events/${user.id}`,
          {
            headers: {
              authorization: `Bearer ${token}`,
            },
            cache: "no-store",
          },
        );
        if (!response.ok) throw new Error("Could not check your registration.");
        const registrations: unknown = await response.json();
        const isAlreadyJoined =
          Array.isArray(registrations) &&
          registrations.some((record: Registration) => {
            const registeredEventId =
              typeof record.event === "string"
                ? record.event
                : (record.event?._id ?? record.event?.id);
            return registeredEventId === event._id;
          });
        if (active) setJoined(isAlreadyJoined);
      } catch (checkError) {
        if (active)
          setError(
            checkError instanceof Error
              ? checkError.message
              : "Could not check your registration.",
          );
      } finally {
        if (active) setChecking(false);
      }
    };
    void checkRegistration();
    return () => {
      active = false;
    };
  }, [event._id, user.id]);

  const handleJoinEvent = async () => {
    if (joining || joined || isFull) return;

    setJoining(true);
    setError("");

    try {
      // Step 1: Check existing registration
      const token = getTokenFromClient();
      const joinedResponse = await fetch(
        `${API_BASE_URL}/joined-events/${user.id}`,
        {
          headers: {
            authorization: `Bearer ${token}`,
          },
          cache: "no-store",
        },
      );

      if (!joinedResponse.ok) {
        throw new Error("Could not verify your registration.");
      }

      const registrations: unknown = await joinedResponse.json();

      const alreadyJoined =
        Array.isArray(registrations) &&
        registrations.some((record: Registration) => {
          const registeredEventId =
            typeof record.event === "string"
              ? record.event
              : (record.event?._id ?? record.event?.id);

          return registeredEventId === event._id;
        });

      if (alreadyJoined) {
        setJoined(true);
        return;
      }

      // Step 2: Get latest event data

      const getResponse = await fetch(`${API_BASE_URL}/events/${event._id}`, {
        headers: {
          authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      });

      if (!getResponse.ok) {
        throw new Error("Could not fetch event details.");
      }

      const latestEvent = await getResponse.json();

      // Step 3: Increase participants by 1
      const updatedEvent = {
        ...latestEvent,
        participants: Number(latestEvent.participants ?? 0) + 1,
      };

      // Step 4: Update event first
      // const token = await getTokenFromClient();
      const updateResponse = await fetch(
        `${API_BASE_URL}/events/${event._id}`,
        {
          headers: {
            authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          method: "PATCH",

          body: JSON.stringify({
            participants: updatedEvent.participants,
          }),
        },
      );

      if (!updateResponse.ok) {
        throw new Error("Could not update event participants.");
      }

      // Step 5: POST updated event
      const postResponse = await fetch(`${API_BASE_URL}/participants`, {
        method: "POST",
        headers: {
          authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user,
          event: updatedEvent,
        }),
      });

      if (!postResponse.ok) {
        const result = await postResponse.json().catch(() => ({}));

        throw new Error(
          result.message || result.error || "Could not join this event.",
        );
      }

      // Step 6: Success
      setJoined(true);
      router.refresh();
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Could not join this event.",
      );
    } finally {
      setJoining(false);
    }
  };

  return (
    <div>
      {error && (
        <p role="alert" className="mb-2 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
      <Button
        onClick={handleJoinEvent}
        disabled={checking || joining || joined || isFull}
        className="mt-7 h-12 w-full cursor-pointer rounded-xl bg-[#228B45] font-bold text-white hover:bg-[#176b34] disabled:cursor-not-allowed disabled:bg-gray-400 dark:bg-[#22A052] dark:hover:bg-green-600"
      >
        {checking || joining ? (
          <Loader2 className="mr-2 size-4 animate-spin" />
        ) : joined ? (
          <CheckCircle2 className="mr-2 size-4" />
        ) : null}
        {checking
          ? "Checking registration..."
          : joining
            ? "Joining..."
            : joined
              ? "Already Joined"
              : isFull
                ? "Event Full"
                : "Join This Event"}
        {!checking && !joining && !joined && !isFull && (
          <ArrowRight className="ml-2 size-4" />
        )}
      </Button>
    </div>
  );
};

export default JoinEventButton;
