import { useState } from "react";
import Image from "./Image";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className="w-full h-16 flex items-center justify-between border-b border-gray-300">
      {/* LOGO */}
      <div className="flex items-center gap-4 text-2xl font-bold">
        <Image src="https://ik.imagekit.io/dkbqvdyq9/logo.png?updatedAt=1757601420039" width={40} height={40} alt="logo" />
        <span className="ml-2 text-xl font-bold">Carnage Log</span>
      </div>
      {/* MOBILE MENU */}
      <div className="md:hidden">
        {/* MOBILE BUTTON */}
        <div
          className="cursor-pointer p-2"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? "X" : "☰"}
        </div>

        {/* MOBILE LINK LIST */}
        <div
          className={`fixed top-16 left-0 w-full h-screen bg-white flex flex-col items-center justify-center gap-8 text-2xl font-medium transition-transform duration-300 ease-in-out
          ${open ? "translate-x-0" : "translate-x-full"}`}
        >
          <a href="#" className="px-4">
            Home
          </a>
          <a href="#" className="px-4">
            Trending
          </a>
          <a href="#" className="px-4">
            Most Popular
          </a>
          <a href="#" className="px-4">
            About
          </a>
          <a href="#" className="px-4">
            <button className="bg-blue-800 text-white px-4 py-2 rounded-3xl">
              Login 👋
            </button>
          </a>
        </div>
      </div>
      {/* DESKTOP MENU */}
      <div className="hidden md:flex items-center gap-8 xl:gap-16 font-medium text-lg">
        <a href="#" className="px-4">
          Home
        </a>
        <a href="#" className="px-4">
          Trending
        </a>
        <a href="#" className="px-4">
          Most Popular
        </a>
        <a href="#" className="px-4">
          About
        </a>
        <a href="#" className="px-4">
          <button className="bg-blue-800 text-white px-4 py-2 rounded-3xl">
            Login 👋
          </button>
        </a>
      </div>
    </div>
  );
};

export default Navbar;
