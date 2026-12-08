import React from "react";
import { Link } from "react-router-dom";

function BrandLogo({ to = "/", variant = "light" }) {
  const isDarkBg = variant === "dark";

  return (
    <Link to={to} className="inline-flex items-center gap-3 group select-none">
      {/* Aap ka Asli HD Logo Icon (Bina Text ke, Taake Kabhi Blur Na Ho) */}
      <img
        src="/images/logo-icon.png"
        alt="Capital Cleaning & Maintenance Logo"
        className={`h-12 w-12 sm:h-14 sm:w-14 flex-shrink-0 rounded-xl object-contain transition-transform duration-200 group-hover:scale-105 ${
          isDarkBg
            ? "bg-white p-1 shadow-md"
            : "bg-white p-0.5 shadow-sm border border-blue-100"
        }`}
      />
    </Link>
  );
}

export default BrandLogo;
