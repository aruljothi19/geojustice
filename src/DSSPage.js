import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, GeoJSON, LayersControl } from "react-leaflet";
import { Database, Droplet, TreePine, ClipboardList, FileDown } from "lucide-react";
import { motion } from "framer-motion";
import "leaflet/dist/leaflet.css";

export default function DSSPage() {
  // Dashboard states
  const [fraHolders, setFraHolders] = useState(0);
  const [cssCoveredPercent, setCssCoveredPercent] = useState(0);

  // Animate counters
  useEffect(() => {
    let holderInterval = setInterval(() => {
      setFraHolders((prev) => (prev < 1245 ? prev + 25 : 1245));
    }, 50);

    let percentInterval = setInterval(() => {
      setCssCoveredPercent((prev) => (prev < 65 ? prev + 1 : 65));
    }, 50);

    return () => {
      clearInterval(holderInterval);
      clearInterval(percentInterval);
    };
  }, []);

  // Map layer visibility
  const [waterLayerVisible, setWaterLayerVisible] = useState(true);
  const [forestLayerVisible, setForestLayerVisible] = useState(true);
  const [schemeLayerVisible, setSchemeLayerVisible] = useState(true);

  // AI recommendations toggle
  const [showAI, setShowAI] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      {/* Dashboard */}
      <motion.section
        className="py-16 px-6 max-w-7xl mx-auto"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-extrabold text-center mb-12">DSS Dashboard</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <motion.div
            className="bg-white p-6 rounded-2xl shadow-lg flex flex-col items-center"
            whileHover={{ scale: 1.05 }}
          >
            <Database className="w-10 h-10 text-green-600 mb-3" />
            <h3 className="font-bold text-xl mb-2">Total FRA Patta Holders</h3>
            <p className="text-green-700 font-bold text-3xl">{fraHolders}</p>
          </motion.div>

          <motion.div
            className="bg-white p-6 rounded-2xl shadow-lg flex flex-col items-center"
            whileHover={{ scale: 1.05 }}
          >
            <ClipboardList className="w-10 h-10 text-blue-600 mb-3" />
            <h3 className="font-bold text-xl mb-2">% Covered Under CSS Schemes</h3>
            <div className="w-full bg-gray-200 h-4 rounded-full overflow-hidden">
              <motion.div
                className="bg-blue-500 h-4 rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: `${cssCoveredPercent}%` }}
                transition={{ duration: 0.8 }}
              ></motion.div>
            </div>
            <p className="text-blue-700 font-semibold mt-2">{cssCoveredPercent}%</p>
          </motion.div>

          <motion.div
            className="bg-white p-6 rounded-2xl shadow-lg"
            whileHover={{ scale: 1.05 }}
          >
            <h3 className="font-bold text-xl mb-4">Active Schemes</h3>
            <ul className="text-gray-700 space-y-2">
              {["PM-KISAN", "Jal Jeevan", "MGNREGA", "DAJGUA"].map((scheme, idx) => (
                <motion.li
                  key={idx}
                  className="flex items-center gap-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.2 }}
                >
                  <span className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></span>
                  {scheme}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </motion.section>

      {/* Scheme Recommendation Engine */}
      <motion.section
        className="py-16 px-6 max-w-7xl mx-auto text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-extrabold mb-8">Scheme Recommendation Engine</h2>
        <motion.button
          className="bg-indigo-600 text-white px-6 py-3 rounded-xl shadow hover:bg-indigo-700 transition"
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowAI(!showAI)}
        >
          {showAI ? "Hide AI Recommendations" : "Show AI Recommendations"}
        </motion.button>

        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={showAI ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="overflow-hidden"
        >
          {showAI && (
            <div className="bg-white mt-8 p-6 rounded-2xl shadow-lg text-left space-y-4">
              <p className="font-medium">AI & Rule-based Suggestions:</p>
              <ul className="list-disc ml-5 text-gray-700 space-y-2">
                <li>
                  If village water index &lt; 40 →{" "}
                  <span className="text-blue-600 font-semibold">Jal Jeevan Borewell</span>
                </li>
                <li>
                  If FRA holder has &lt; 2 acres →{" "}
                  <span className="text-green-600 font-semibold">PM-KISAN Direct Benefit</span>
                </li>
                <li>
                  If degraded forest cover →{" "}
                  <span className="text-orange-600 font-semibold">MGNREGA Afforestation</span>
                </li>
              </ul>
            </div>
          )}
        </motion.div>
      </motion.section>

      {/* Layered Map View */}
      <motion.section
        className="py-16 px-6 max-w-7xl mx-auto"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-4xl font-extrabold text-center mb-12">🗺 Layered Map View</h2>
        <motion.div
          className="h-[70vh] w-full relative border rounded-2xl shadow-lg overflow-hidden"
          whileHover={{ scale: 1.01 }}
        >
          <MapContainer center={[22.9734, 78.6569]} zoom={6} className="h-full w-full">
            <LayersControl position="topright">
              <LayersControl.BaseLayer checked name="OpenStreetMap">
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              </LayersControl.BaseLayer>

              {waterLayerVisible && (
                <LayersControl.Overlay checked name="Water Index">
                  <GeoJSON data={null} style={{ color: "blue" }} />
                </LayersControl.Overlay>
              )}
              {forestLayerVisible && (
                <LayersControl.Overlay checked name="Forest Cover">
                  <GeoJSON data={null} style={{ color: "green" }} />
                </LayersControl.Overlay>
              )}
              {schemeLayerVisible && (
                <LayersControl.Overlay checked name="Recommended Schemes">
                  <GeoJSON data={null} style={{ color: "orange" }} />
                </LayersControl.Overlay>
              )}
            </LayersControl>
          </MapContainer>

          {/* Floating Layer Controls */}
          <motion.div
            className="absolute top-4 left-4 bg-white rounded-lg shadow-lg p-4 z-50 space-y-2 w-64"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="font-semibold mb-2">Layer Controls</h3>
            <label className="flex items-center gap-2 cursor-pointer">
              <Droplet className="w-4 h-4 text-blue-500" />
              <input
                type="checkbox"
                checked={waterLayerVisible}
                onChange={() => setWaterLayerVisible(!waterLayerVisible)}
              />
              Water Index
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <TreePine className="w-4 h-4 text-green-600" />
              <input
                type="checkbox"
                checked={forestLayerVisible}
                onChange={() => setForestLayerVisible(!forestLayerVisible)}
              />
              Forest Cover
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <ClipboardList className="w-4 h-4 text-orange-600" />
              <input
                type="checkbox"
                checked={schemeLayerVisible}
                onChange={() => setSchemeLayerVisible(!schemeLayerVisible)}
              />
              Recommended Schemes
            </label>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Reports */}
      <motion.section
        className="py-16 px-6 bg-gradient-to-r from-green-50 to-green-100"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-extrabold mb-6">Download Reports</h2>
          <p className="text-gray-700 mb-10">
            FRA holders & recommended schemes, scheme coverage gaps
          </p>
          <div className="grid sm:grid-cols-2 gap-6">
            <motion.button
              className="flex items-center justify-center gap-2 bg-white text-green-700 font-bold py-4 px-8 rounded-2xl shadow-lg border border-green-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FileDown /> Excel (.xlsx)
            </motion.button>
            <motion.button
              className="flex items-center justify-center gap-2 bg-white text-blue-700 font-bold py-4 px-8 rounded-2xl shadow-lg border border-blue-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FileDown /> PDF Report
            </motion.button>
          </div>
        </div>
      </motion.section>

      {/* Feedback & Monitoring */}
      <motion.section
        className="py-16 px-6 max-w-7xl mx-auto"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-extrabold text-center mb-12">
          Feedback & Monitoring
        </h2>
        <motion.div
          className="bg-white p-6 rounded-2xl shadow-lg text-gray-700 space-y-4"
          whileHover={{ scale: 1.02 }}
        >
          <p>Mobile-based beneficiary updates.</p>
          <p>Government officials can upload scheme progress photos.</p>
        </motion.div>
      </motion.section>
    </div>
  );
}
