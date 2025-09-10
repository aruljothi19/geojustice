import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-green-200 to-green-400 flex flex-col justify-center items-center text-center px-6">
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl md:text-6xl font-extrabold text-green-900 drop-shadow-lg"
      >
        Welcome to GeoJustice
      </motion.h1>
      <p className="mt-6 text-lg md:text-xl text-green-800 max-w-2xl">
        A platform for AI-based Asset Mapping, WebGIS Dashboards & Decision Support Systems for FRA Patta Holders.
      </p>

      <div className="mt-10 flex flex-wrap gap-6 justify-center">
        <Link
          to="/signin"
          className="bg-green-700 hover:bg-green-800 text-white px-8 py-3 rounded-full shadow-lg font-semibold transition transform hover:scale-105"
        >
          Sign In
        </Link>
        <Link
          to="/signup"
          className="bg-white text-green-700 hover:bg-green-100 px-8 py-3 rounded-full shadow-lg font-semibold transition transform hover:scale-105"
        >
          Sign Up
        </Link>
      </div>
    </div>
  );
}
