import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Download, MapPin, Layers, Sprout } from "lucide-react";
import { motion } from "framer-motion";

// Dummy analytics data
const landUseData = [
  { name: "Agricultural Land", value: 45 },
  { name: "Forest Cover", value: 35 },
  { name: "Water Bodies", value: 10 },
  { name: "Homesteads", value: 10 },
];

// Vibrant color palette
const COLORS = ["#4ADE80", "#16A34A", "#3B82F6", "#F97316"];

export default function AIAssetMapping() {
  return (
    <div className="bg-gray-100 min-h-screen font-sans antialiased text-gray-800">
      
      {/* Page Header */}
      <div
        className="relative text-white py-20 px-6 text-center shadow-lg"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/80 to-green-800/80"></div>
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            AI Asset Mapping
          </h1>
          <p className="mt-4 text-xl md:text-2xl font-light">
            Visualizing assets detected via Satellite Imagery & AI/ML
          </p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">

        {/* 1. Satellite Imagery Viewer (original placeholder retained) */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="bg-white rounded-3xl shadow-2xl p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-gray-900">Satellite Imagery Viewer</h2>
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-full shadow-lg transition-transform transform hover:scale-105">
                <MapPin className="inline-block mr-2" size={20} /> View Map
              </button>
            </div>
            <div className="relative w-full h-[500px] bg-gray-200 rounded-2xl overflow-hidden flex items-center justify-center border-4 border-gray-300">
              {/* Placeholder for actual map/slider */}
              <div className="text-center text-gray-500 text-lg">
                <Layers className="mx-auto mb-2" size={48} />
                [Before/After Slider Placeholder]
              </div>
            </div>
            <p className="text-gray-600 text-sm mt-4 text-center">
              High-resolution overlay (Google Earth Engine / Sentinel) integration goes here.
            </p>
          </div>
        </motion.section>

        {/* 2. Detected Asset Layers */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl font-bold text-center mb-12">Detected Asset Layers</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Sprout size={32} className="text-green-600" />, title: "Forest Cover", desc: "Shaded green overlay highlights dense vegetation.", hover: "hover:bg-green-50" },
              { icon: <Layers size={32} className="text-lime-600" />, title: "Agricultural Land", desc: "Polygon outlines for cultivated areas.", hover: "hover:bg-lime-50" },
              { icon: <Layers size={32} className="text-blue-600" />, title: "Water Bodies", desc: "Automatically detected blue polygons.", hover: "hover:bg-blue-50" },
              { icon: <MapPin size={32} className="text-orange-600" />, title: "Homesteads", desc: "Point markers for residential areas.", hover: "hover:bg-orange-50" },
            ].map((item, idx) => (
              <div
                key={idx}
                className={`bg-white p-8 rounded-2xl shadow-lg transition-transform transform hover:scale-105 ${item.hover}`}
              >
                <div className="flex items-center space-x-4 mb-3">
                  {item.icon}
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                </div>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* 3. Analytics */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl shadow-2xl p-8 flex flex-col items-center">
              <h3 className="text-2xl font-bold mb-6 text-center">Land Use Breakdown (%)</h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={landUseData}
                      dataKey="value"
                      cx="50%"
                      cy="50%"
                      outerRadius={120}
                      fill="#8884d8"
                      label
                    >
                      {landUseData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Model & Asset Information</h3>
              <div className="space-y-4">
                <p><span className="font-semibold text-green-700">Model Used:</span> Convolutional Neural Network (CNN)</p>
                <div className="grid grid-cols-2 gap-4">
                  <p><span className="font-semibold text-green-700">Precision:</span> <span className="text-lg font-bold">92%</span></p>
                  <p><span className="font-semibold text-green-700">Recall:</span> <span className="text-lg font-bold">89%</span></p>
                </div>
                <p><span className="font-semibold text-green-700">F1-score:</span> <span className="text-lg font-bold">90%</span></p>
              </div>
              <hr className="my-6 border-gray-200" />
              <div className="space-y-3">
                <h4 className="text-xl font-semibold">Asset Counts</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>🌾 Farms: <span className="font-bold">1,245</span></li>
                  <li>🌳 Forest Patches: <span className="font-bold">867</span></li>
                  <li>💧 Water Bodies: <span className="font-bold">312</span></li>
                  <li>🏠 Homesteads: <span className="font-bold">1,980</span></li>
                </ul>
              </div>
            </div>
          </div>
        </motion.section>

        {/* 4. Download Section */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-green-200 to-green-400 text-green-900 py-16 px-8 rounded-3xl shadow-2xl">
            <h2 className="text-4xl font-extrabold mb-10 drop-shadow-lg">
               Download Data
            </h2>
            <div className="flex justify-center gap-8 flex-wrap">
              <button className="flex items-center gap-2 bg-white text-green-700 font-bold py-4 px-10 rounded-full shadow-lg transition-all duration-300 hover:bg-green-100 hover:shadow-xl transform hover:scale-110">
                <Download size={22} /> Shapefile
              </button>
              <button className="flex items-center gap-2 bg-white text-blue-700 font-bold py-4 px-10 rounded-full shadow-lg transition-all duration-300 hover:bg-blue-100 hover:shadow-xl transform hover:scale-110">
                <Download size={22} /> GeoJSON
              </button>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
