import { FaRegCalendarAlt } from "react-icons/fa";
import TravelCard from "./TravelCard";

export default function UpcomingEvents() {
  return (
    <section className=" px-8 py-8  backdrop-blur-[4px] ">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10  ">
        {/* Left: Icon + Title + Description */}
        <div className="flex items-start gap-0 ">
          {/* <div className="text-sky-500 text-2xl">
            <FaRegCalendarAlt />
          </div> */}
          {/* <div className="text-white">
            <h2 className="text-2xl font-bold">UPCOMING EVENTS</h2>
            <p className="">
              Explore the most exciting events happening soon! Book your spot
              now and stay updated.
            </p>
          </div> */}
        </div>

        {/* Right: Button */}
        {/* <button className="  border-2 border-white text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 hover:text-white transition">
          SEE ALL UPCOMING EVENTS
        </button> */}
      </div>

      {/* Cards Section */}
      <div className="flex flex-wrap gap-8 justify-center md:justify-start">
        <TravelCard
          image="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
          title="Santorini Sunset Loft"
          price="$890"
          description="Experience a cliffside loft with iconic white walls, blue domes, and magical sunset views."
          rating={4.8}
          tags={["Romantic Stay", "2 Night Trip"]}
          onBook={() => alert("Booking Santorini Loft!")}
        />

        <TravelCard
          image="https://images.unsplash.com/photo-1526772662000-3f88f10405ff"
          title="Bali Beach Villa"
          price="$1200"
          description="Luxury villa with private pool and beach access in Bali. Perfect for families and groups."
          rating={4.9}
          tags={["Luxury", "Family Friendly"]}
          onBook={() => alert("Booking Bali Villa!")}
        />

        <TravelCard
          image="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
          title="Swiss Alps Cabin"
          price="$750"
          description="Cozy wooden cabin surrounded by snow-covered mountains and breathtaking views."
          rating={4.7}
          tags={["Adventure", "Winter Escape"]}
          onBook={() => alert("Booking Swiss Alps Cabin!")}
        />
         <TravelCard
          image="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
          title="Swiss Alps Cabin"
          price="$750"
          description="Cozy wooden cabin surrounded by snow-covered mountains and breathtaking views."
          rating={4.7}
          tags={["Adventure", "Winter Escape"]}
          onBook={() => alert("Booking Swiss Alps Cabin!")}
        />
         <TravelCard
          image="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
          title="Swiss Alps Cabin"
          price="$750"
          description="Cozy wooden cabin surrounded by snow-covered mountains and breathtaking views."
          rating={4.7}
          tags={["Adventure", "Winter Escape"]}
          onBook={() => alert("Booking Swiss Alps Cabin!")}
        />
      </div>
    </section>
  );
}
