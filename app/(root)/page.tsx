import EventCard from "@/components/EventCard";
import ExpoloreBtn from "@/components/ExploreBtn";
import { useId } from "react";
import { events } from "@/lib/constants";

export default function Home() {
  const eventKeyId = useId();
  console.log('Hello root component')
  return (
    <section>
      <h1 className="text-center">The Hub for Every Dev <br /> Event You Can't Miss</h1>
      <p className="text-center mt-5">Hackathons, Meetups, and Conferences, All in One Place</p>
      <ExpoloreBtn />

      <div className="mt-20 space-y-7">
        <h3 className="text-center">Featured Events</h3>
        <ul className="events">
          {
            events.map((event) =>
              <li key={eventKeyId}>
                <EventCard {...event} />
              </li>
            )
          }
        </ul>
      </div>
    </section>
  );
}
