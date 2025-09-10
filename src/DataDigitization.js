import React, { useState } from "react";
import { motion } from "framer-motion";

function DataDigitization() {
  const [files, setFiles] = useState([]);
  const [records, setRecords] = useState([
    {
      id: 1,
      village: "Village A",
      holder: "Ramesh Kumar",
      type: "IFR",
      status: "Pending",
      coordinates: "21.34, 78.92",
    },
    {
      id: 2,
      village: "Village B",
      holder: "Sita Devi",
      type: "CFR",
      status: "Granted",
      coordinates: "20.89, 79.11",
    },
  ]);

  const handleFileUpload = (event) => {
    const uploaded = Array.from(event.target.files);
    setFiles([...files, ...uploaded]);
  };

  const handleChange = (id, field, value) => {
    setRecords((prev) =>
      prev.map((r) => (r.id === id ? { ...r, [field]: value } : r))
    );
  };

  return (
    <div className="p-8 space-y-12 bg-gradient-to-br from-green-50 via-white to-green-100 min-h-screen">
      {/* 1. Document Upload */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="glass-card"
      >
        <h2 className="section-title"> Document Upload</h2>
        <div className="p-6 rounded-xl bg-white/70 backdrop-blur-lg shadow-lg">
          <input
            type="file"
            multiple
            accept=".pdf,.jpeg,.jpg,.png"
            onChange={handleFileUpload}
            className="mb-4 block w-full border rounded-lg cursor-pointer text-sm text-gray-600"
          />
          <p className="text-gray-700 font-medium">
             Uploaded: {files.length} file(s)
          </p>
        </div>
      </motion.section>

      {/* 2. AI Processing Panel */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="glass-card"
      >
        <h2 className="section-title"> AI Processing Panel</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="p-4 border rounded-xl bg-gradient-to-tr from-white to-green-50 shadow-md"
          >
            <h3 className="font-semibold mb-2"> OCR Extracted Text</h3>
            <p className="text-sm text-gray-600">
              (Simulated OCR output) → Example FRA document text...
            </p>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="p-4 border rounded-xl bg-gradient-to-tr from-white to-green-50 shadow-md"
          >
            <h3 className="font-semibold mb-2"> NER Highlighted Entities</h3>
            <ul className="list-disc list-inside text-sm space-y-1">
              <li><strong>Village Name:</strong> Village A</li>
              <li><strong>Patta Holder(s):</strong> Ramesh Kumar</li>
              <li><strong>Claim Type:</strong> IFR</li>
              <li><strong>Status:</strong> Pending</li>
              <li><strong>Coordinates:</strong> 21.34, 78.92</li>
            </ul>
          </motion.div>
        </div>
      </motion.section>

      {/* 3. Verification Table */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="glass-card"
      >
        <h2 className="section-title"> Verification Table</h2>
        <div className="overflow-x-auto rounded-xl shadow-lg">
          <table className="w-full border-collapse border border-gray-200 text-sm bg-white/70 backdrop-blur-md rounded-lg">
            <thead className="bg-green-100 text-gray-800">
              <tr>
                {["Village", "Patta Holder", "Claim Type", "Status", "Coordinates"].map((head) => (
                  <th key={head} className="border p-3 text-left font-semibold">{head}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {records.map((rec) => (
                <tr key={rec.id} className="hover:bg-green-50 transition">
                  {["village", "holder", "type", "status", "coordinates"].map((field) => (
                    <td key={field} className="border p-2">
                      <input
                        className="w-full border px-2 py-1 rounded-md focus:ring-2 focus:ring-green-400"
                        value={rec[field]}
                        onChange={(e) => handleChange(rec.id, field, e.target.value)}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.section>

      {/* 4. Progress Dashboard */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="glass-card"
      >
        <h2 className="section-title"> Progress Dashboard</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { value: "65%", label: "Digitization Completed", color: "from-green-400 to-green-600" },
            { value: "120", label: "Pending Records", color: "from-yellow-400 to-yellow-600" },
            { value: "4", label: "Districts Processed", color: "from-blue-400 to-blue-600" },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              className={`p-6 rounded-xl shadow-lg text-center text-white bg-gradient-to-r ${stat.color}`}
            >
              <p className="text-3xl font-bold">{stat.value}</p>
              <p className="mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 5. Export Options */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="glass-card"
      >
        <h2 className="section-title"> Export Options</h2>
        <div className="flex gap-4 flex-wrap">
          {[
            { label: "Export CSV", color: "green" },
            { label: "Export JSON", color: "blue" },
            { label: "Export Shapefile", color: "purple" },
          ].map((btn, idx) => (
            <motion.button
              key={idx}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`bg-${btn.color}-600 hover:bg-${btn.color}-700 text-white px-5 py-2 rounded-lg shadow-md transition`}
            >
              {btn.label}
            </motion.button>
          ))}
        </div>
      </motion.section>
    </div>
  );
}

export default DataDigitization;
