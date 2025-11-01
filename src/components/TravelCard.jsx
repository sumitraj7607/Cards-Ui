import { FaRegBookmark, FaStar } from "react-icons/fa";

export default function TravelCard({
  image,
  title,
  price,
  description,
  rating,
  tags = [],
  onBook,
}) {
  return (
    <div className="relative w-72 rounded-3xl overflow-hidden  border-3 border-white ">
      {/* Background Image */}
      <img
        src={image}
        alt={title}
        className="w-full h-96 object-cover"
      />

      {/* Overlay (glass gradient blur) */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent backdrop-blur-[1px]   " />

      {/* Bookmark Icon */}
      <div className="absolute top-2 right-2 bg-black/40 backdrop-blur-md p-2 rounded-full text-white cursor-pointer hover:bg-white/40 transition">
        <FaRegBookmark size={18} />
      </div>

      {/* Content */}
      <div className="absolute bottom-0 w-full p-5 flex flex-col gap-3">
        {/* Title + Price */}
        <div className="flex justify-between items-center">
          <h2 className="text-white text-lg font-semibold drop-shadow-md">
            {title}
          </h2>
          <span className="bg-white/30 text-white font-semibold px-3 py-1 rounded-lg text-sm backdrop-blur-md ">
            {price}
          </span>
        </div>

        {/* Description */}
        <p className="text-white text-sm leading-snug">
          {description}
        </p>

        {/* Rating + Tags */}
        <div className="flex flex-wrap items-center gap-2">
          {rating && (
            <span className="flex items-center gap-1 text-xs text-white bg-white/40 px-2 py-1 rounded-md backdrop-blur-md">
              <FaStar className="text-yellow-400" /> {rating}
            </span>
          )}
          {tags.map((tag, idx) => (
            <span
              key={idx}
              className="text-xs text-white  px-2 py-1 rounded-md backdrop-blur-md"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTA Button */}
        <button
          onClick={onBook}
          className=" w-full py-2 bg-white text-black font-semibold rounded-lg shadow hover:bg-gray-100 transition"
        >
          Book Now
        </button>
      </div>
    </div>
  );
}
