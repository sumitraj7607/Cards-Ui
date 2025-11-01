import { useState } from "react";
import { Search, MapPin } from "lucide-react";
import { FaSortUp, FaCaretDown, FaHome, FaBars, FaTimes } from "react-icons/fa";
import { LuTickets } from "react-icons/lu";
import Input from "./Searchbar";




export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false); // location dropdown
  const [mobileMenu, setMobileMenu] = useState(false); // mobile menu
  const [location, setLocation] = useState("");

  return (
    <div className=" fixed top-0 left-0 w-full  z-50 px-10 ">
      

      {/* Navbar Container */}
      <nav className="relative    bg-white/100 rounded-md shadow-lg flex items-center justify-between px-12 py-3 ">
        {/* Logo */}
        <div className="text-xl font-bold text-blue-700">
          My<span className="text-blue-600">Tag</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-6 text-blue-700">
          <a
            href="#"
            className="relative flex items-center gap-1 font-medium group"
          >
            <FaHome size={20} /> Home
            <span className="absolute left-0 -bottom-2 w-0 h-[3px] bg-blue-700 transition-all duration-300 group-hover:w-full"></span>
          </a>

          <a
            href="#"
            className="relative flex items-center gap-1 font-medium group"
          >
            <LuTickets size={20} /> Browse Events
            <span className="absolute left-0 -bottom-2 w-0 h-[3px] bg-blue-700 transition-all duration-300 group-hover:w-full"></span>
          </a>
        </div>

        {/* Middle Section (Search + Location) - Desktop */}
        <div className="hidden md:flex items-center gap-4">
          {/* Search */}
          <div className="flex items-center  bg-white/100  rounded-full shadow border-1 border-blue-700">
          <div className=" py-3 px-3 text-blue-700 rounded-md">

            <Search size={20} />
          </div>
            <input
              type="text"
              placeholder="Search events..."
              className="bg-transparent outline-none text-sm text-gray-700 w-44"
            />
          </div>
          {/* <Input/> */}
          

          {/* Location Selector */}
          <div
            className="relative bg-white/90  rounded-full shadow cursor-pointer flex items-center gap-2 border-1 border-blue-700"
            onClick={() => setIsOpen(!isOpen)}
          >
            <div className=" py-3 px-2 text-blue-700 rounded-md ">

            <MapPin size={20} />
            </div>
            <span className="text-sm text-gray-700">
              {location || "Select Location"}
            </span>
            {isOpen ? <FaSortUp size={20} /> : <FaCaretDown size={20} />}

            {/* Dropdown */}
            {isOpen && (
              <div className="absolute top-12 left-0 w-40 bg-white rounded-lg shadow-lg overflow-hidden z-20">
                {["Mafeteng", "Maseru", "Leribe", "Mohales Hoek"].map((city) => (
                  <div
                    key={city}
                    onClick={() => {
                      setLocation(city);
                      setIsOpen(false);
                    }}
                    className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                  >
                    {city}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Menu (Desktop) */}
        <div className="hidden md:flex items-center ">
          <button className="px-6 py-1 text-lg font-medium bg-blue-700 text-white  rounded-md shadow-md hover:bg-blue-800 ">
            Sign In
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden text-blue-700">
          {mobileMenu ? (
            <FaTimes size={24} onClick={() => setMobileMenu(false)} />
          ) : (
            <FaBars size={24} onClick={() => setMobileMenu(true)} />
          )}
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenu && (
        <div className="absolute top-[8vh] left-0 w-full bg-white rounded-md shadow-lg z-20 px-6 py-4 flex flex-col gap-4 text-blue-700 md:hidden">
          <a href="#" className="flex items-center gap-2">
            <FaHome size={18} /> Home
          </a>
          <a href="#" className="flex items-center gap-2">
            <LuTickets size={18} /> Browse Events
          </a>

          {/* Search */}
          <div className="flex items-center space-x-2 bg-white/90 px-3 py-1 rounded-md shadow border-2 border-gray-100">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search events..."
              className="bg-transparent outline-none text-sm text-gray-700 w-full"
            />
          </div>
            {/* <Input/> */}

          {/* Location */}
          <div
            className="relative bg-white/90 text-black px-3 py-1 rounded-md shadow cursor-pointer flex items-center gap-2 border-2 border-gray-100"
            onClick={() => setIsOpen(!isOpen)}
          >
            <MapPin size={20} />
            <span className="text-sm text-gray-700">
              {location || "Select Location"}
            </span>
            {isOpen ? <FaSortUp size={20} /> : <FaCaretDown size={20} />}

            {isOpen && (
              <div className="absolute top-12 left-0 w-40 bg-white rounded-lg shadow-lg overflow-hidden z-20">
                {["Delhi", "Maseru", "Kolkata", "Bangalore"].map((city) => (
                  <div
                    key={city}
                    onClick={() => {
                      setLocation(city);
                      setIsOpen(false);
                    }}
                    className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                  >
                    {city}
                  </div>
                ))}
              </div>
            )}
          </div>

          <button className="w-full px-4 py-2 text-sm font-medium bg-white text-gray-900 hover:text-white rounded-md shadow hover:bg-blue-800 border-2 border-gray-100">
            Sign In
          </button>
        </div>
      )}
    </div>
  );
}
