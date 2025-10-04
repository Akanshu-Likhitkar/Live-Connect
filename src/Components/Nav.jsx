

import React from "react";
import { Video } from "lucide-react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-gray-900 text-gray-300  shadow-md">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <Video className="w-8 h-8 text-rose-500" />
            <span className="text-2xl font-bold text-white">LiveConnect</span>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex gap-8 text-gray-300">
            <Link to="/" className="hover:text-rose-500 transition-colors">Home</Link>
            <Link to="/features" className="hover:text-rose-500 transition-colors">Features</Link>
            <Link to="/pricing" className="hover:text-rose-500 transition-colors">Pricing</Link>
            <Link to="/support" className="hover:text-rose-500 transition-colors">Support</Link>
          </nav>

          {/* Buttons */}
          <div className="hidden md:flex gap-4">
            < a href="#joinsection"
              
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold transition-colors"
            >
              Join Room
            </a>
            
          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;
