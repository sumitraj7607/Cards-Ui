import React from "react";

export default function Button({
  children,
  onClick,
  type = "button",
  className = "",
  variant = "primary", // primary | secondary | danger
  fullWidth = false,
}) {
  // Base styles
  const baseStyles =
    "px-6 py-3 rounded-lg font-medium transition-colors duration-200";

  // Variant styles
  const variants = {
    primary: "bg-blue-900 text-white hover:bg-blue-700",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
    danger: "bg-red-600 text-white hover:bg-red-700",
  };

  // Width
  const widthClass = fullWidth ? "w-full" : "w-auto";

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${widthClass} ${className}`}
    >
      {children}
    </button>
  );
}
