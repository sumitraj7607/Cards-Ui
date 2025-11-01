import React, { useState } from "react";
import { FaSearch, FaGlobe, FaCalendarAlt, FaDollarSign } from "react-icons/fa";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import { FaGripHorizontal } from 'react-icons/fa';

const FilterSection = () => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedPrice, setSelectedPrice] = useState("");

  const tags = ["All", "CONCERT", "SPORTS", "THEATRE", "COMEDY", "EXHIBITION", "FESTIVAL", "WORKSHOP","OTHER"];
  const languages = ["English", "Hindi"];
  const categories = ["Sport", "Concert", "Festival", "Conference"];
  const prices = [ "M0 - M500", "M501 - M2000", "M2000+"];

  return (
    <div className="w-full   py-6 px-4 md:px-10 space-y-4">
      {/* Header */}
      <div className="flex justify-between items-center ">
        <h2 className="text-3xl font-semibold text-black ">Filter</h2>
        {/* <button className=" text-white py-2 px-2 bg-blue-700 rounded-md cursor-pointer text-[15px] mt-2">See All</button> */}
      </div>

      {/* Tags */}
      <div className="flex flex-wrap space-x-5 ">
        {tags.map((tag, index) => (
          <button
            key={index}
            className={`px-4 py-1 rounded-md text-sm font-normal ${
              tag === "All"
                ? "bg-white text-black cursor-pointer hover:bg-gray-800 hover:text-white transition"
                : "bg-gray-800  hover:bg-white text-white hover:text-black      cursor-pointer"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Filters Row */}
      <div className="flex flex-wrap  space-x-6 ">
        {/* Date */}
        <div className="flex items-center bg-white rounded-md px-3 py-2 w-full sm:w-[200px]">
          <FaCalendarAlt className="mr-2 text-gray-900  text-[20px]" />
          <DatePicker
            selected={selectedDate}
            onChange={(date) => setSelectedDate(date)}
            placeholderText="Select Date"
            className="bg-transparent text-black text-[15px] font-normal w-full"
          />
        </div>

        {/* Languages */}
        <div className="flex items-center bg-white  rounded-md px-3 py-2 w-full sm:w-[200px]">
          <FaGlobe className="mr-2 text-gray-900 text-[20px]" />
          <select
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
            className="bg-transparent w-full text-black font-normal text-[15px] outline-none"
          >
            <option value="">Languages</option>
            {languages.map((lang) => (
              <option key={lang}>{lang}</option>
            ))}
          </select>
        </div>

        {/* Categories */}
        <div className="flex items-center bg-white  rounded-md px-3 py-2 w-full sm:w-[200px]">
          <FaGripHorizontal className="mr-2 text-gray-900 text-[20px]" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-transparent w-full text-black  font-normal text-[15px] outline-none"
          >
            <option value="">Categories</option>
            {categories.map((cat) => (
              <option key={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Price */}
        <div className="flex items-center bg-white rounded-md px-3 py-2 w-full sm:w-[200px]">
          <FaDollarSign className="mr-2 text-gray-900 text-[20px] " />
          <select
            value={selectedPrice}
            onChange={(e) => setSelectedPrice(e.target.value)}
            className="bg-transparent w-full text-black font-normal text-[15px] outline-none"
          >
            <option value="">Price</option>
            {prices.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </div>

        {/* Search Button */}
        <button className="flex items-center gap-2 bg-blue-700 hover:bg-blue-600 text-white px-5 py-2 rounded-md font-medium text-[20px]">
          <FaSearch size={18} /> Search
        </button>
      </div>

      {/* Your Search */}
      {/* <div className="flex items-center flex-wrap gap-2 mt-4">
        <p className="text-gray-400 text-sm">your search:</p>
        <span className="bg-neutral-800 px-3 py-1 rounded-md text-sm">Texas</span>
        <span className="bg-neutral-800 px-3 py-1 rounded-md text-sm">200$</span>
        <span className="bg-neutral-800 px-3 py-1 rounded-md text-sm flex items-center gap-1">
          This weekend <span className="text-gray-400">✕</span>
        </span>
      </div> */}
    </div>
  );
};

export default FilterSection;
