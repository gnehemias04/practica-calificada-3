import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();

  const handleChange = (e) => {
    const path = e.target.value;
    if (path) {
      navigate(path);
    }
  };
  return (
    <header className="h-[7%] w-full flex justify-around p-4  items-center  bg-gradient-to-br from-white via-white to-blue-200/60">
      <div className="flex items-center">
        <img
          className="w-24 mr-[15%]"
          src="/public/navbar/WhatsApp Image 2025-08-27 at 14.40.03_02b8d081.jpg"
          alt=""
        />
        <select onChange={handleChange} className="md:hidden">
          <option value="/">Home⏷</option>
          <option value="/services">Services⏷</option>
          <option value="/works">Works⏷</option>
          <option value="/contact">Contact⏷</option>
        </select>
        <nav className="gap-8 text-gray-600 hidden md:flex">
          <Link to="/"> Home⏷</Link>
          <Link to="/services">Services⏷</Link>
          <Link to="/works">Works⏷</Link>
          <Link to="/contact">Contact⏷</Link>
        </nav>
      </div>
      <div className="hidden sm:flex gap-4 items-center">
        <button className="text-blue-500 font-semibold">Log In</button>
        <button
          className="font-semibold text-transparent bg-clip-text 
             bg-gradient-to-r from-violet-400 via-purple-500 to-blue-500 px-3 rounded-lg shadow-sm shadow-violet-400"
        >
          Sign Up
        </button>
      </div>
    </header>
  );
}
