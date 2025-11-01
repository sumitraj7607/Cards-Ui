import React from "react";
import EventFilters from "../components/EventFilters";
import EventCard from "../components/EventCard";
const LayoutEvents = () => {
  return (
     
    
    
    
    
    
    
    <div className="  bg-gradient-to-b from-blue-100 to white text-white flex flex-col items-center  ">
      {/* Filter Section */}
        <EventFilters/>

      {/* Events Cards Section */}
      <div className="  ">
        {/* <h3 className="text-lg font-semibold mb-4">Upcoming Events</h3> */}
        {/* Card Grid */}
        <div className="grid  sm:grid-cols-1 lg:grid-cols-3 xl:grid-cols-1">
          {/* Ab EventsCard ko map karke dikhana best rahega */}
          
              <EventCard  />
            
        </div>
      </div>
    </div>
    
  );
};

export default LayoutEvents;
