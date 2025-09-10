import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, Legend } from "recharts";
import { motion } from "framer-motion";
import "leaflet/dist/leaflet.css";

function FRAAtlas() {
  // Mock FRA claims
  const claims = [
    { id: 1, holder: "Ramesh Kumar", status: "Pending", type: "IFR", coords: [21.34, 78.92], district: "Nagpur" },
    { id: 2, holder: "Sita Devi", status: "Granted", type: "CFR", coords: [20.89, 79.11], district: "Nagpur" },
    { id: 3, holder: "Adivasi Group", status: "Granted", type: "CR", coords: [19.76, 78.55], district: "Gadchiroli" },
  ];

  const [filter, setFilter] = useState("All");

  // Filtered claims
  const filteredClaims = filter === "All" ? claims : claims.filter(c => c.status === filter);

  // Stats for pie chart
  const statusData = [
    { name: "Granted", value: claims.filter(c => c.status === "Granted").length },
    { name: "Pending", value: claims.filter(c => c.status === "Pending").length },
    { name: "Rejected", value: claims.filter(c => c.status === "Rejected").length },
  ];
  const COLORS = ["#4ade80", "#facc15", "#f87171"];

  // Stats for bar chart
  const districtData = [
    { district: "Nagpur", claims: claims.filter(c => c.district === "Nagpur").length },
    { district: "Gadchiroli", claims: claims.filter(c => c.district === "Gadchiroli").length },
  ];

  return (
    <div className="p-8 space-y-12">
      {/* Interactive FRA Map */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="text-2xl font-bold mb-4">Interactive FRA Map</h2>
        <motion.div
          className="h-[400px] w-full border rounded overflow-hidden shadow"
          whileHover={{ scale: 1.01 }}
        >
          <MapContainer center={[20.59, 78.96]} zoom={6} style={{ height: "100%", width: "100%" }}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            {filteredClaims.map((claim) => (
              <Marker key={claim.id} position={claim.coords}>
                <Popup>
                  <p><strong>Holder:</strong> {claim.holder}</p>
                  <p><strong>Type:</strong> {claim.type}</p>
                  <p><strong>Status:</strong> {claim.status}</p>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </motion.div>
      </motion.section>

      {/* Filter & Search */}
      <motion.section
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-2xl font-bold mb-4">Filter & Search</h2>
        <div className="flex flex-wrap gap-4">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="All">All</option>
            <option value="Pending">Pending</option>
            <option value="Granted">Granted</option>
            <option value="Rejected">Rejected</option>
          </select>
          <input
            type="text"
            placeholder="Search by Holder / Claim ID"
            className="border p-2 rounded flex-1"
          />
        </div>
      </motion.section>

      {/* Statistics Panel */}
      <motion.section
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="text-2xl font-bold mb-4">Statistics Panel</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {/* Pie Chart */}
          <motion.div
            className="p-4 border rounded shadow bg-white"
            whileHover={{ scale: 1.05 }}
          >
            <h3 className="font-semibold mb-2">Granted vs Pending</h3>
            <PieChart width={300} height={250}>
              <Pie
                data={statusData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                isAnimationActive={true}
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </motion.div>

          {/* Bar Chart */}
          <motion.div
            className="p-4 border rounded shadow bg-white"
            whileHover={{ scale: 1.05 }}
          >
            <h3 className="font-semibold mb-2">Claims by District</h3>
            <BarChart width={400} height={250} data={districtData}>
              <XAxis dataKey="district" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="claims" fill="#60a5fa" isAnimationActive={true} />
            </BarChart>
          </motion.div>
        </div>
      </motion.section>

      {/* Timeline Slider */}
      <motion.section
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="text-2xl font-bold mb-4">Timeline Slider</h2>
        <input type="range" min="2006" max="2025" defaultValue="2025" className="w-full" />
        <p className="text-sm text-gray-600 mt-2">Showing FRA claims progress year by year</p>
      </motion.section>

      {/* Downloadable Maps */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="text-2xl font-bold mb-4">Downloadable Maps</h2>
        <motion.button
          className="bg-blue-600 text-white px-4 py-2 rounded"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          Export Map (PNG/PDF)
        </motion.button>
      </motion.section>
    </div>
  );
}

export default FRAAtlas;
