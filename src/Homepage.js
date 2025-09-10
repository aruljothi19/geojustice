import React from "react";
import { motion } from "framer-motion";
import { Landmark, Trees, Users, Scale } from "lucide-react";

export default function Home() {
  return (
    <div className="w-full">
      {/* Header Banner */}
      <div
        className="relative h-[60vh] flex items-center justify-center text-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10 px-6">
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-4xl md:text-5xl font-bold drop-shadow-lg"
          >
            AI-powered FRA Atlas & Decision Support System
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mt-4 text-lg md:text-xl text-gray-200 drop-shadow"
          >
            For Integrated Monitoring of Forest Rights Act Implementation in
            Madhya Pradesh, Tripura, Odisha, and Telangana
          </motion.p>
        </div>
      </div>

      {/* Animated Stats */}
      <section className="py-12 px-6 bg-gray-50">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto text-center">
          {[
            { label: "FRA Patta Holders", value: 12450 },
            { label: "Villages Covered", value: 870 },
            { label: "Schemes Linked", value: 12 },
            { label: "Officials & NGOs", value: 145 },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="bg-white shadow-md rounded-xl p-6"
            >
              <h3 className="text-3xl font-bold text-green-600">
                <motion.span
                  initial={{ textContent: 0 }}
                  animate={{ textContent: stat.value }}
                  transition={{ duration: 2 }}
                >
                  {stat.value}
                </motion.span>
              </h3>
              <p className="text-gray-700 mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About FRA & Problem */}
      <section className="py-16 px-6 text-center max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-black">About FRA & Problem</h2>
        <p className="text-gray-700 text-lg leading-relaxed">
          The Forest Rights Act (2006) recognizes rights of forest-dwelling
          communities. However, legacy records are scattered and fragmented. Our
          AI-powered system digitizes, maps, and integrates FRA data into a
          single decision-support platform.
        </p>

        {/* Infographic Flow */}
        <div className="flex items-center justify-center gap-6 mt-10 flex-wrap">
          {["Legacy Records", "AI Digitization", "WebGIS", "Decision Support System"].map(
            (step, i) => (
              <React.Fragment key={i}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className={`px-6 py-4 rounded-lg shadow-md text-lg font-medium ${
                    i === 0
                      ? "bg-green-100"
                      : i === 1
                      ? "bg-yellow-100"
                      : i === 2
                      ? "bg-blue-100"
                      : "bg-purple-100"
                  }`}
                >
                  {step}
                </motion.div>
                {i < 3 && (
                  <motion.span
                    animate={{ y: [0, -5, 0] }}
                    transition={{ repeat: Infinity, duration: 1.2 }}
                    className="text-2xl"
                  >
                    ➡️
                  </motion.span>
                )}
              </React.Fragment>
            )
          )}
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="py-16 px-6 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-10 text-black">
          Feature Highlights
        </h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[
            { title: "Data Digitization", desc: "OCR + NER on FRA documents" },
            { title: "FRA Atlas", desc: "Visual repository of IFR, CR, CFR claims" },
            { title: "AI Asset Mapping", desc: "Mapping land, water, forest, homesteads" },
            { title: "WebGIS", desc: "Interactive mapping & layers" },
            { title: "Decision Support System", desc: "Recommendations & policy integration" },
          ].map((feature, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05, rotate: 1 }}
              className="bg-white p-6 rounded-xl shadow-md transition"
            >
              <h3 className="text-xl font-semibold mb-3 text-green-600">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Target Users */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-10 text-black">Target Users</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {[
            { name: "Ministries", icon: <Landmark className="w-8 h-8 text-green-600 mb-2 mx-auto" /> },
            { name: "Forest Dept.", icon: <Trees className="w-8 h-8 text-green-600 mb-2 mx-auto" /> },
            { name: "NGOs", icon: <Users className="w-8 h-8 text-green-600 mb-2 mx-auto" /> },
            { name: "Policy Makers", icon: <Scale className="w-8 h-8 text-green-600 mb-2 mx-auto" /> },
          ].map((user, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-green-100 py-6 rounded-lg shadow-md font-medium"
            >
              {user.icon}
              {user.name}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Future Scope */}
      <section className="py-16 px-6 bg-gray-50 text-center">
        <h2 className="text-3xl font-bold mb-8 text-black">Future Scope</h2>
        <motion.ul
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-lg text-gray-700 space-y-4 max-w-2xl mx-auto"
        >
          <li>🌍 Real-time satellite feed monitoring</li>
          <li>📡 IoT sensor integration (soil, water)</li>
          <li>📱 Mobile-based FRA patta holder feedback</li>
        </motion.ul>
      </section>
    </div>
  );
}
