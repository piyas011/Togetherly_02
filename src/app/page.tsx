import EventGallery from "@/components/home/EventGallery";
import Hero from "@/components/home/Hero";
import Newsletter from "@/components/home/Newsletter";
import RecentEvents from "@/components/home/RecentEvents";

export default function Home() {
  return (
    <div>
      <Hero />
      <RecentEvents />
      <EventGallery />
      <Newsletter />
    </div>
  );
}
