import { useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const slides = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80",
    title: "YOUR GATEWAY TO EASY, FAST TICKETS",
    subtitle: "Book your tickets instantly and securely.",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=1600&q=80",
    title: "DISCOVER AMAZING DESTINATIONS",
    subtitle: "Find events, travels, and experiences near you.",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1532614338840-ab30cf10ed36?auto=format&fit=crop&w=1600&q=80",
    title: "QUICK, EASY & SECURE BOOKING",
    subtitle: "Get your tickets in seconds — anytime, anywhere.",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goNext = () => setCurrent((prev) => (prev + 1) % slides.length);
  const goPrev = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="relative w-full h-[100vh] overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute top-0 left-0 w-full h-full transition-opacity duration-700 ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          {/* Background Image */}
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />

          {/* Gradient Overlay + Text */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/50 to-transparent flex items-center justify-start px-10 md:px-20">
            <div className="max-w-xl">
              <h1 className="text-3xl md:text-5xl font-bold text-indigo-800 mb-4">
                {slide.title}
              </h1>
              <p className="text-gray-700 text-lg md:text-xl font-medium">
                {slide.subtitle}
              </p>
            </div>
          </div>
        </div>
      ))}

      {/* ⬅️ Left Arrow */}
      <button
        onClick={goPrev}
        className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-blue-800/70 text-white p-3 rounded-full hover:bg-blue-800 transition z-20"
      >
        <FaChevronLeft size={20} />
      </button>

      {/* ➡️ Right Arrow */}
      <button
        onClick={goNext}
        className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-blue-800/70 text-white p-3 rounded-full hover:bg-blue-800 transition z-20"
      >
        <FaChevronRight size={20} />
      </button>

      {/* 🔘 Dots Indicator */}
      <div className="absolute bottom-6 w-full flex justify-center gap-2 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full transition-all ${
              i === current ? "bg-blue-600 scale-110" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
