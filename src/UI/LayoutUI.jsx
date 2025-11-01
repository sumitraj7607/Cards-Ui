
import EventCard from "../components/EventCard";
import HeroSlider from "../components/HeroSlider";
import HomeSection from "../components/HomePage";
import Navbar from "../components/Navbar";


export default function Layout({ children }) {
  return (
    <div className="">
      {/* <div className="min-h-screen bg-cover bg-center bg-fixed   "  style={{ backgroundImage: "url('public/HomeBg.jpg')" }}
    >
    <HomeSection/>
    
    
    <EventCard/>
    </div>
    */}
    <Navbar />
          <HeroSlider/>
      
    </div>
  );
}

