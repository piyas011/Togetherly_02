import EventGallery from "@/components/home/EventGallery";
import Hero from "@/components/home/Hero";
import RecentEvents from "@/components/home/RecentEvents";

export default function Home() {
  return (
    <div>
      <Hero />
      <RecentEvents />
      <EventGallery />
    </div>
  );
}
