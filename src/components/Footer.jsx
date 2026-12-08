import React from "react";
import {
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import {
  trackWhatsAppConversion,
  trackCallConversion,
  trackEmailConversion,
} from "../utils/googleAds";
import { useCityContext } from "../hooks/useCityContext";
import { services, CITY_LIST } from "../data/siteData";
import BrandLogo from "./BrandLogo";

function Footer() {
  const { city, basePath } = useCityContext();

  const whatsappLink = `https://wa.me/${city.whatsapp}?text=${encodeURIComponent(
    `Assalam-o-Alaikum Capital Cleaning & Maintenance, I need a service in ${city.name}.`,
  )}`;

  return (
    <footer className="bg-[#111827] text-white py-12 mt-16 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-10 text-center md:text-left">
          {/* Column 1: Crisp Vector Logo, Business Info & Office Address */}
          <div className="flex flex-col items-center md:items-start">
            <BrandLogo to={basePath || "/"} variant="dark" />

            <p className="text-gray-400 mt-4 leading-relaxed text-sm">
              Professional cleaning, geyser & AC repair, and roof waterproofing
              services in {city.name}. Reliable doorstep solutions for homes,
              apartments, offices, and commercial properties.
            </p>
            <div className="mt-5 space-y-2 text-sm text-gray-400">
              <p className="flex items-start justify-center md:justify-start gap-2">
                <FaMapMarkerAlt className="text-blue-500 mt-1 flex-shrink-0" />
                <span>{city.address}</span>
              </p>
            </div>
          </div>

          {/* Column 2: Dynamic Services Links */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-lg font-semibold text-white mb-4 border-b-2 border-blue-500 pb-1 inline-block">
              Our Services in {city.shortName}
            </h4>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-left">
              {services.map((service) => (
                <Link
                  key={service.slug}
                  to={`${basePath}/service/${service.slug}`}
                  className="text-gray-400 hover:text-blue-400 hover:translate-x-1 transition-all duration-300"
                >
                  {service.title}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 3: Contact Info */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-lg font-semibold text-white mb-4 border-b-2 border-blue-500 pb-1 inline-block">
              Contact {city.shortName} Team
            </h4>
            <div className="space-y-3.5 text-sm w-full max-w-[220px] mx-auto md:mx-0">
              <a
                href={`tel:${city.phone.replace(/[^0-9+]/g, "")}`}
                onClick={trackCallConversion}
                className="flex items-center gap-3 bg-gray-800 p-3 rounded-lg hover:bg-blue-600 transition duration-300 w-full"
              >
                <FaPhoneAlt className="text-blue-400" />
                <span>{city.phone}</span>
              </a>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={trackWhatsAppConversion}
                className="flex items-center gap-3 bg-gray-800 p-3 rounded-lg hover:bg-green-600 transition duration-300 w-full"
              >
                <FaWhatsapp className="text-green-400 text-lg" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href="mailto:capitalcleaningservices4@gmail.com"
                onClick={trackEmailConversion}
                className="flex items-center gap-3 bg-gray-800 p-3 rounded-lg hover:bg-gray-700 transition duration-300 w-full"
              >
                <FaEnvelope className="text-gray-400" />
                <span className="truncate">Email Us</span>
              </a>
            </div>
          </div>
        </div>

        {/* Service Cities Bar */}
        <div className="mt-10 pt-6 border-t border-gray-800/80 flex flex-wrap items-center justify-center gap-3 text-xs text-gray-400">
          <span className="font-semibold text-gray-300 uppercase tracking-wider">
            Service Areas:
          </span>
          {CITY_LIST.map((targetCity) => (
            <Link
              key={targetCity.slug}
              to={`/${targetCity.slug}`}
              className={`px-3 py-1 rounded-full border transition ${
                city.slug === targetCity.slug
                  ? "border-blue-500 text-blue-400 bg-blue-500/10 font-semibold"
                  : "border-gray-700 text-gray-400 hover:border-blue-500 hover:text-white"
              }`}
            >
              {targetCity.name}
            </Link>
          ))}
        </div>

        {/* Copyright */}
        <div className="mt-6 pt-6 border-t border-gray-800 text-center">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Capital Cleaning & Maintenance. All
            Rights Reserved.
          </p>
          <p className="text-xs text-gray-600 mt-1">
            Professional Cleaning, Repair & Waterproofing Services in{" "}
            {city.name}.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
