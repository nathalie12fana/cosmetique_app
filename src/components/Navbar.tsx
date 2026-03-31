"use client";

import Link from "next/link";
import React from "react";
import Menue from "./Menue";
import { BaggageClaim } from "lucide-react";
import SearchBar from "./SearchBar";
import Navicons from "./Navicons";

const Navbar = () => {
  return (
    <div className="h-20 px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 relative ">
      {/* ===== MOBILE ===== */}
      <div className="h-full flex items-center justify-between md:hidden">
        <Link href="/">
          <div className="text-2xl font-semibold tracking-wide">LAMA</div>
        </Link>
        <Menue />
      </div>

      {/* ===== BIGGER SCREENS ===== */}
      <div className="hidden md:flex items-center justify-between h-full gap-8">
        {/* LEFT */}
        <div className="w-1/3 xl:w-1/2 flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <BaggageClaim width={24} height={24} className="text-red-400" />
            <div className="text-2xl font-semibold tracking-wide">LAMA</div>
          </Link>

          {/* ✅ liens affichés dès md (pas seulement xl) */}
          <div className="hidden md:flex gap-4 text-sm font-medium text-gray-700">
            <Link href="/" className="hover:text-red-400 transition-colors">
              Home
            </Link>
            <Link href="/shop" className="hover:text-red-400 transition-colors">
              Shop
            </Link>
            <Link href="/deals" className="hover:text-red-400 transition-colors">
              Deals
            </Link>
            <Link href="/about" className="hover:text-red-400 transition-colors">
              About
            </Link>
            <Link href="/contact" className="hover:text-red-400 transition-colors">
              Contact
            </Link>
          </div>
        </div>

        {/* RIGHT */}
        <div className="w-2/3 xl:w-1/2 flex items-center justify-between gap-6">
          <SearchBar />
          <Navicons />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
