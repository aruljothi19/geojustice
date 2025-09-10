import React from "react";
import { BrowserRouter as Router, Routes, Route, NavLink, useLocation } from "react-router-dom";
import Home from "./Homepage";
import AIAssetMapping from "./AIAssetMapping";
import WebGISDashboard from "./WebGIS";
import DSSPage from "./DSSPage";
import LandingPage from "./LandingPage";
import SignIn from "./SignIn";
import SignUp from "./SignUp";
import DataDigitization from "./DataDigitization"; // ✅ Import Data Digitization
import FRAAtlas from "./FRAAtlas"; // ✅ Import FRA Atlas

function Navbar() {
  return (
    <nav className="p-4 bg-green-700 text-white flex gap-6">
      <NavLink
        to="/home"
        className={({ isActive }) =>
          isActive ? "font-bold underline" : "hover:underline"
        }
      >
        Home
      </NavLink>

      {/* ✅ Data Digitization */}
      <NavLink
        to="/data-digitization"
        className={({ isActive }) =>
          isActive ? "font-bold underline" : "hover:underline"
        }
      >
        Data Digitization
      </NavLink>

      {/* ✅ FRA Atlas */}
      <NavLink
        to="/fra-atlas"
        className={({ isActive }) =>
          isActive ? "font-bold underline" : "hover:underline"
        }
      >
        FRA Atlas
      </NavLink>

      <NavLink
        to="/ai-asset-mapping"
        className={({ isActive }) =>
          isActive ? "font-bold underline" : "hover:underline"
        }
      >
        AI Asset Mapping
      </NavLink>

      <NavLink
        to="/webgis"
        className={({ isActive }) =>
          isActive ? "font-bold underline" : "hover:underline"
        }
      >
        WebGIS
      </NavLink>

      <NavLink
        to="/dss"
        className={({ isActive }) =>
          isActive ? "font-bold underline" : "hover:underline"
        }
      >
        DSS
      </NavLink>
    </nav>
  );
}

function AppContent() {
  const location = useLocation();

  // Hide navbar on Landing, SignIn, and SignUp
  const hideNavbar =
    location.pathname === "/" ||
    location.pathname === "/signin" ||
    location.pathname === "/signup";

  return (
    <>
      {!hideNavbar && <Navbar />}

      <Routes>
        {/* Public pages */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />

        {/* Main app pages (with navbar) */}
        <Route path="/home" element={<Home />} />
        <Route path="/data-digitization" element={<DataDigitization />} /> {/* ✅ New Route */}
        <Route path="/fra-atlas" element={<FRAAtlas />} /> {/* ✅ FRA Atlas Route */}
        <Route path="/ai-asset-mapping" element={<AIAssetMapping />} />
        <Route path="/webgis" element={<WebGISDashboard />} />
        <Route path="/dss" element={<DSSPage />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
