import React from "react";


export default function HeroSection() {
  return (
    <section className="relative min-h-[100vh] flex items-center justify-center px-6 overflow-hidden">
      {/* Background Image (Fixed + Blur) */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed blur-[4px]"
        style={{
          backgroundImage: "url('/HomeBg.jpg')", 
        }}
      ></div>

      {/* Dark Overlay for contrast */}
      {/* <div className="absolute inset-0 bg-black/20"></div> */}

      {/* Content Wrapper */}
      <div className="relative z-10 max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-10 items-center text-white ">
        {/* Left Content */}
        <div className="space-y-6 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight drop-shadow-lg">
            Your Ultimate
                       {" "} 
            <span className="text-blue-300"> Ticket
                                 Destination</span>
          </h1>
          <p className="text-white text-lg md:text-2xl">
            Step into the future of events with MyTag. We offer a hassle free experience. No lines, just vibes!
          </p>
          <button className=" border-2 border-white  px-6 py-3 bg-blue-700 rounded-lg shadow-lg text-lg font-medium hover:bg-blue-600 hover:scale-105 transition hidden md:block">
            Explore Events
          </button>
          
        </div>

        {/* Right Image */}
        <div className="flex justify-center md:justify-end">
          <img
            src="/HomePage.png" 
            alt="Event Ticket"
            className="w-52 md:w-72 lg:w-100 rounded-xl shadow-2xl border-2 border-white/80"
          />
        </div>
      </div>
    </section>
  );
}
