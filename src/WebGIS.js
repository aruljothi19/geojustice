import React, { useState } from "react";
import { MapContainer, TileLayer, GeoJSON, LayersControl } from "react-leaflet";
import { Database } from "lucide-react"; 
import { motion } from "framer-motion";
import "leaflet/dist/leaflet.css";

export default function WebGISDashboard() {
  // Layer visibility state
  const [fraLayerVisible, setFraLayerVisible] = useState(true);
  const [assetLayerVisible, setAssetLayerVisible] = useState(true);
  const [infraLayerVisible, setInfraLayerVisible] = useState(true);
  const [groundLayerVisible, setGroundLayerVisible] = useState(true);

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-800">
      {/* 1. Full-Screen GIS Map */}
      <motion.section
        className="h-[80vh] w-full relative"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <MapContainer
          center={[22.9734, 78.6569]}
          zoom={6}
          className="h-full w-full"
        >
          {/* Base Layers */}
          <LayersControl position="topright">
            <LayersControl.BaseLayer checked name="OpenStreetMap">
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            </LayersControl.BaseLayer>
            <LayersControl.BaseLayer name="Satellite">
              <TileLayer url="https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png" />
            </LayersControl.BaseLayer>

            {/* Overlay Layers */}
            {fraLayerVisible && (
              <LayersControl.Overlay checked name="FRA Claims">
                <GeoJSON data={null} style={{ color: "green" }} />
              </LayersControl.Overlay>
            )}
            {assetLayerVisible && (
              <LayersControl.Overlay checked name="Asset Mapping">
                <GeoJSON data={null} style={{ color: "blue" }} />
              </LayersControl.Overlay>
            )}
            {infraLayerVisible && (
              <LayersControl.Overlay checked name="Infrastructure">
                <GeoJSON data={null} style={{ color: "orange" }} />
              </LayersControl.Overlay>
            )}
            {groundLayerVisible && (
              <LayersControl.Overlay checked name="Groundwater/Soil Zones">
                <GeoJSON data={null} style={{ color: "brown" }} />
              </LayersControl.Overlay>
            )}
          </LayersControl>
        </MapContainer>

        {/* Filter & Layer Controls */}
        <motion.div
          className="absolute top-4 left-4 bg-white rounded-lg shadow-md p-4 space-y-2 z-50 w-64"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <h3 className="font-semibold mb-2">Layer Controls</h3>
          <div className="flex flex-col gap-1">
            <label>
              <input
                type="checkbox"
                checked={fraLayerVisible}
                onChange={() => setFraLayerVisible(!fraLayerVisible)}
              />{" "}
              FRA Claims
            </label>
            <label>
              <input
                type="checkbox"
                checked={assetLayerVisible}
                onChange={() => setAssetLayerVisible(!assetLayerVisible)}
              />{" "}
              Asset Mapping
            </label>
            <label>
              <input
                type="checkbox"
                checked={infraLayerVisible}
                onChange={() => setInfraLayerVisible(!infraLayerVisible)}
              />{" "}
              Infrastructure
            </label>
            <label>
              <input
                type="checkbox"
                checked={groundLayerVisible}
                onChange={() => setGroundLayerVisible(!groundLayerVisible)}
              />{" "}
              Groundwater / Soil
            </label>
          </div>
          <div className="mt-4">
            <input
              type="text"
              placeholder="Search Village / Patta ID"
              className="w-full p-2 border rounded-md"
            />
          </div>
        </motion.div>
      </motion.section>

      {/* 3. Analytics Dashboard */}
      <motion.section
        className="py-16 px-6 max-w-7xl mx-auto"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl font-extrabold text-center mb-12">
          Interactive Analytics Dashboard
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {/* FRA Progress */}
          <motion.div
            className="bg-gradient-to-br from-green-100 to-green-200 p-6 rounded-2xl shadow-md hover:shadow-xl transition"
            whileHover={{ scale: 1.05 }}
          >
            <h3 className="font-bold text-xl mb-4">FRA Progress</h3>
            <p className="text-gray-700 mb-2">Implementation Status:</p>
            <div className="w-full bg-gray-300 rounded-full h-4 overflow-hidden">
              <motion.div
                className="bg-green-600 h-4"
                initial={{ width: "0%" }}
                animate={{ width: "65%" }}
                transition={{ duration: 1.5 }}
              ></motion.div>
            </div>
            <p className="text-sm mt-2 text-gray-600">
              65% Completed (Statewide)
            </p>
            <p className="text-sm mt-2 text-gray-600">
              Hierarchy: Village → Block → District → State
            </p>
          </motion.div>

          {/* CSS Schemes */}
          <motion.div
            className="bg-gradient-to-br from-blue-100 to-blue-200 p-6 rounded-2xl shadow-md hover:shadow-xl transition"
            whileHover={{ scale: 1.05 }}
          >
            <h3 className="font-bold text-xl mb-4">CSS Schemes & Indicators</h3>
            <ul className="space-y-2 text-gray-700">
              <li>💧 Water Index: <span className="font-semibold">78%</span></li>
              <li>🌾 Livelihood Assets: <span className="font-semibold">1,245</span></li>
              <li>🏥 Infra Gaps: <span className="font-semibold">38%</span></li>
            </ul>
          </motion.div>

          {/* Data Insights */}
          <motion.div
            className="bg-gradient-to-br from-purple-100 to-purple-200 p-6 rounded-2xl shadow-md hover:shadow-xl transition"
            whileHover={{ scale: 1.05 }}
          >
            <div className="flex items-center mb-4">
              <Database className="text-purple-700 mr-3" size={28} />
              <h3 className="font-bold text-xl">Data Insights</h3>
            </div>
            <p className="text-gray-700">Recent Updates:</p>
            <ul className="mt-2 space-y-1 text-sm text-gray-600">
              <li>✔ 12 New FRA Claims Approved</li>
              <li>✔ 4 Groundwater Surveys Added</li>
              <li>✔ Infra Layer Updated: Aug 2025</li>
            </ul>
          </motion.div>
        </div>
      </motion.section>

      {/* 4. Download Reports */}
      <motion.section
        className="py-16 px-6 bg-gradient-to-r from-green-50 to-green-100"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-extrabold mb-6">Download Map Reports</h2>
          <p className="text-gray-700 mb-10">
            Export customized reports in multiple formats for offline analysis & sharing.
          </p>
          <div className="grid sm:grid-cols-2 gap-6">
            <motion.button
              className="bg-white text-green-700 font-bold py-4 px-8 rounded-2xl shadow-lg hover:shadow-xl border border-green-300 transition"
              whileHover={{ scale: 1.05 }}
            >
              Shapefile (.shp)
            </motion.button>
            <motion.button
              className="bg-white text-blue-700 font-bold py-4 px-8 rounded-2xl shadow-lg hover:shadow-xl border border-blue-300 transition"
              whileHover={{ scale: 1.05 }}
            >
              GeoJSON (.geojson)
            </motion.button>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
