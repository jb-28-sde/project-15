import React from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Heart, GraduationCap } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-3 text-2xl font-semibold tracking-tight text-gray-900"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md">
            <GraduationCap size={22} />
          </span>
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            GeeksCart
          </span>
        </Link>

        <div className="flex items-center gap-6">
          <Link
            to="/wishlist"
            className="group flex items-center gap-2 rounded-full px-4 py-2 text-gray-600 transition-all hover:bg-gray-100 hover:text-gray-900"
          >
            <Heart
              size={20}
              className="transition-transform group-hover:scale-110"
            />
            <span className="font-medium">Wishlist</span>
          </Link>

          <Link
            to="/cart"
            className="group flex items-center gap-2 rounded-full px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md transition-all hover:shadow-lg hover:from-blue-700 hover:to-indigo-700"
          >
            <ShoppingCart
              size={20}
              className="transition-transform group-hover:scale-110"
            />
            <span className="font-medium">Cart</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
