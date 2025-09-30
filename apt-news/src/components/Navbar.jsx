import { MenuIcon, X } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Styling NavLink aktif
  const navItemClass = ({ isActive }) =>
    isActive
      ? "text-white-300 font-bold border-b-2 border-white-300 pb-1"
      : "hover:text-white-200";

  return (
    <>
      <nav className="z-10 border-b-2 border-white flex bg-green-700 w-full h-16 fixed top-0 left-0 items-center justify-between px-4">
        <div className="text-white font-bold text-2xl">APT-News</div>

        {/* Desktop Menu */}
        <ul className="hidden gap-10 text-white md:flex">
          <li>
            <NavLink to="/" className={navItemClass}>
              Beranda
            </NavLink>
          </li>
          <li>
            <NavLink to="/berita" className={navItemClass}>
              Berita
            </NavLink>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden inline-flex w-6 h-6 relative cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          <MenuIcon
            className={`text-white w-6 h-6 absolute transition-all duration-200 ${
              isOpen ? "opacity-0 rotate-90" : "opacity-100 rotate-0"
            }`}
          />
          <X
            className={`text-white w-6 h-6 absolute transition-all duration-200 ${
              isOpen ? "opacity-100 rotate-90" : "opacity-0 rotate-0"
            }`}
          />
        </button>
      </nav>

      {/* Mobile Dropdown Menu */}
      <div
        className={`fixed top-16 left-0 w-full py-4 bg-green-800 z-50 transition-all duration-200 ${
          isOpen ? "block" : "hidden"
        }`}
      >
        <ul className="flex flex-col text-white items-center gap-4">
          <li>
            <NavLink to="/" className={navItemClass} onClick={() => setIsOpen(false)}>
              Beranda
            </NavLink>
          </li>
          <li>
            <NavLink to="/berita" className={navItemClass} onClick={() => setIsOpen(false)}>
              Berita
            </NavLink>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Navbar;
