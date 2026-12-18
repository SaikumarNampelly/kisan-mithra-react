import React, { useState } from "react";
import Products from "./Products";
import AddPesticide from "./AddPesticide";
import { AnimatePresence, motion } from "framer-motion";

const cardVariants = {
  hidden: {
    opacity: 0,
    scale: 0.96,
    y: 20,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.25,
      ease: "easeOut",
    },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: -15,
    transition: {
      duration: 0.2,
      ease: "easeIn",
    },
  },
};

const ManageProducts = () => {
  const [activeCard, setActiveCard] = useState("seeds");

  return (
    <div className="max-w-6xl mx-auto p-2 sm:p-6 bg-white rounded-xl">
      {/* Category Switcher */}
      <div className="flex justify-center gap-4 sm:gap-6 mb-8">
        <button
          onClick={() => setActiveCard("seeds")}
          className={`px-6 py-3 rounded-lg font-medium transition ${
            activeCard === "seeds"
              ? "bg-green-700 text-white shadow-md ring-2 ring-green-300"
              : "bg-green-100 text-green-800 hover:bg-green-200"
          }`}
        >
          🌱 Seeds
        </button>
        <button
          onClick={() => setActiveCard("pesticides")}
          className={`px-6 py-3 rounded-lg font-medium transition ${
            activeCard === "pesticides"
              ? "bg-orange-600 text-white shadow-md ring-2 ring-orange-300"
              : "bg-orange-100 text-orange-800 hover:bg-orange-200"
          }`}
        >
          🧪 Pesticides
        </button>
      </div>

      {/* Animated Cards */}
      <AnimatePresence mode="wait">
        {activeCard === "seeds" && (
          <motion.div
            key="seeds"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <Products />
          </motion.div>
        )}

        {activeCard === "pesticides" && (
          <motion.div
            key="pesticides"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <AddPesticide />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ManageProducts;
