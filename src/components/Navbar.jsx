import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useCityContext } from "../hooks/useCityContext";
import { CITY_LIST } from "../data/siteData";
import BrandLogo from "./BrandLogo";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // ✅ Universal City Context se current city aur basePath hasil karein
  const { city, basePath, isCitySpecific } = useCityContext();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // ✅ Smart City Switcher: Current page ko barqarar rakhte hue shehar badalta hai
  const handleCitySwitch = (targetSlug) => {
    const newBase = targetSlug ? `/${targetSlug}` : "";
    const subPath = isCitySpecific
      ? location.pathname.replace(basePath, "")
      : location.pathname;

    const destination = `${newBase}${subPath === "/" ? "" : subPath}` || "/";
    navigate(destination);
  };

  const linkStyle = ({ isActive }) =>
    `relative transition font-medium ${
      isActive ? "text-[#1D4ED8]" : "text-gray-600"
    } hover:text-[#1D4ED8]`;

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/85 backdrop-blur-xl shadow-lg border-b border-white/40"
          : "bg-gradient-to-r from-[#EFF6FF] via-white to-[#DBEAFE] backdrop-blur-md"
      }`}
      aria-label="Main navigation"
    >
      <div className="px-4 py-3 md:py-4 h-18 md:h-20 flex justify-between items-center max-w-7xl mx-auto">
        {/* ✅ CRISP HD BRAND LOGO - LINKS TO CURRENT CITY HOMEPAGE */}
        <BrandLogo to={basePath || "/"} variant="light" />

        {/* DESKTOP MENU + CITY SWITCHER */}
        <div className="hidden md:!flex items-center gap-8">
          <ul className="flex gap-8 items-center text-sm lg:text-base">
            <li>
              <NavLink to={basePath || "/"} className={linkStyle} end>
                Home
              </NavLink>
            </li>

            <li>
              <NavLink to={`${basePath}/services`} className={linkStyle}>
                Services
              </NavLink>
            </li>

            <li>
              <NavLink to={`${basePath}/about`} className={linkStyle}>
                About
              </NavLink>
            </li>

            <li>
              <NavLink to={`${basePath}/contact`} className={linkStyle}>
                Contact
              </NavLink>
            </li>
          </ul>

          {/* ✅ DESKTOP CITY SWITCHER PILLS */}
          <div
            className="flex items-center bg-blue-50/90 border border-blue-200 rounded-full p-1 gap-1"
            role="group"
            aria-label="Select City"
          >
            {CITY_LIST.map((item) => {
              const isSelected = city.slug === item.slug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => handleCitySwitch(item.slug)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-[#1D4ED8] text-white shadow-sm"
                      : "text-gray-600 hover:text-[#1D4ED8] hover:bg-white/60"
                  }`}
                >
                  {item.shortName}
                </button>
              );
            })}
          </div>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          className="md:hidden text-2xl p-2 focus:outline-none transition-colors duration-300 text-[#1D4ED8] hover:text-blue-700"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        id="mobile-navigation"
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-white border-t border-gray-100 px-6 py-4 space-y-4 shadow-xl text-base font-medium">
          {/* ✅ MOBILE CITY SWITCHER */}
          <div className="pb-3 border-b border-gray-100">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
              Select City
            </p>
            <div className="flex flex-wrap gap-2">
              {CITY_LIST.map((item) => {
                const isSelected = city.slug === item.slug;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => handleCitySwitch(item.slug)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      isSelected
                        ? "bg-[#1D4ED8] text-white shadow-sm"
                        : "bg-blue-50 text-gray-700 hover:bg-blue-100"
                    }`}
                  >
                    {item.shortName}
                  </button>
                );
              })}
            </div>
          </div>

          <NavLink
            to={basePath || "/"}
            end
            className={({ isActive }) =>
              `block transition-colors ${isActive ? "text-blue-700 font-bold" : "text-gray-600 hover:text-blue-700"}`
            }
          >
            Home
          </NavLink>

          <NavLink
            to={`${basePath}/services`}
            className={({ isActive }) =>
              `block transition-colors ${isActive ? "text-blue-700 font-bold" : "text-gray-600 hover:text-blue-700"}`
            }
          >
            Services
          </NavLink>

          <NavLink
            to={`${basePath}/about`}
            className={({ isActive }) =>
              `block transition-colors ${isActive ? "text-blue-700 font-bold" : "text-gray-600 hover:text-blue-700"}`
            }
          >
            About
          </NavLink>

          <NavLink
            to={`${basePath}/contact`}
            className={({ isActive }) =>
              `block transition-colors ${isActive ? "text-blue-700 font-bold" : "text-gray-600 hover:text-blue-700"}`
            }
          >
            Contact
          </NavLink>
        </div>
      </div>
    </motion.nav>
  );
}

export default Navbar;
