"use client";

import { useState } from "react";
import PropertyCard from "@/components/PropertyCard";
import { properties } from "@/data/properties";
import { ChevronLeft, ChevronRight, Filter } from "lucide-react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

// --------------------
// Animation Variants
// --------------------
const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const fadeIn: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.5,
    },
  },
};

const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const scaleIn: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const filterAnimation: Variants = {
  hidden: {
    opacity: 0,
    y: -20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  },
  hover: {
    y: -2,
    boxShadow: "0 8px 25px -5px rgba(0, 0, 0, 0.1)",
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 20,
    },
  },
};

const selectAnimation: Variants = {
  hidden: {
    opacity: 0,
    x: -10,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
    },
  },
  hover: {
    scale: 1.02,
    borderColor: "#F97316",
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 20,
    },
  },
};

const paginationButton: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.9,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.3,
    },
  },
  hover: {
    scale: 1.05,
    y: -2,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 20,
    },
  },
  tap: {
    scale: 0.95,
  },
};

const pageNumber: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.8,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
    },
  },
  hover: {
    scale: 1.1,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 15,
    },
  },
};

// --------------------
// Page
// --------------------
export default function PropertiesPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const propertiesPerPage = 6;

  // Calculate pagination
  const indexOfLastProperty = currentPage * propertiesPerPage;
  const indexOfFirstProperty = indexOfLastProperty - propertiesPerPage;
  const currentProperties = properties.slice(
    indexOfFirstProperty,
    indexOfLastProperty,
  );
  const totalPages = Math.ceil(properties.length / propertiesPerPage);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-gray-50 min-h-screen py-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Title */}
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-4xl md:text-5xl font-poppins font-bold text-gray-900 mb-8 text-center"
        >
          Available Properties
        </motion.h1>

        {/* Filter Section */}
        <motion.div
          variants={filterAnimation}
          initial="hidden"
          animate="visible"
          whileHover="hover"
          className="bg-white rounded-lg shadow-md p-6 mb-8"
        >
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            <div>
              <motion.div
                variants={fadeUp}
                className="flex items-center mb-2"
              >
                <Filter size={16} className="text-[#F97316] mr-2" />
                <label
                  htmlFor="propertyType"
                  className="block text-sm font-medium text-gray-700"
                >
                  Property Type
                </label>
              </motion.div>
              <motion.select
                variants={selectAnimation}
                whileHover="hover"
                id="propertyType"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-colors text-black"
              >
                <option>All Types</option>
                <option>Apartment</option>
                <option>House</option>
                <option>Condo</option>
                <option>Townhouse</option>
              </motion.select>
            </div>

            <div>
              <motion.div
                variants={fadeUp}
                className="flex items-center mb-2"
              >
                <Filter size={16} className="text-[#F97316] mr-2" />
                <label
                  htmlFor="priceRange"
                  className="block text-sm font-medium text-gray-700"
                >
                  Price Range
                </label>
              </motion.div>
              <motion.select
                variants={selectAnimation}
                whileHover="hover"
                id="priceRange"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-colors text-black"
              >
                <option>All Prices</option>
                <option>Under Ksh.2,000</option>
                <option>Ksh.2,000 - Ksh.3,500</option>
                <option>Ksh.3,500 - Ksh.5,000</option>
                <option>Over Ksh.5,000</option>
              </motion.select>
            </div>

            <div>
              <motion.div
                variants={fadeUp}
                className="flex items-center mb-2"
              >
                <Filter size={16} className="text-[#F97316] mr-2" />
                <label
                  htmlFor="bedrooms"
                  className="block text-sm font-medium text-gray-700"
                >
                  Bedrooms
                </label>
              </motion.div>
              <motion.select
                variants={selectAnimation}
                whileHover="hover"
                id="bedrooms"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-colors"
              >
                <option>Any</option>
                <option>1+</option>
                <option>2+</option>
                <option>3+</option>
                <option>4+</option>
              </motion.select>
            </div>
          </motion.div>
        </motion.div>

        {/* Properties Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
        >
          {currentProperties.map((property, index) => (
            <motion.div
              key={property.id}
              variants={scaleIn}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="h-full"
            >
              <PropertyCard property={property} />
            </motion.div>
          ))}
        </motion.div>

        {/* Pagination */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          className="flex items-center justify-center gap-2"
        >
          <motion.button
            variants={paginationButton}
            whileHover="hover"
            whileTap="tap"
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft size={20} className="mr-1" />
            Previous
          </motion.button>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex gap-2"
          >
            {[...Array(totalPages)].map((_, index) => (
              <motion.button
                key={index + 1}
                variants={pageNumber}
                whileHover="hover"
                onClick={() => setCurrentPage(index + 1)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  currentPage === index + 1
                    ? "bg-[#F97316] text-white shadow-lg"
                    : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
                }`}
                whileTap={{ scale: 0.95 }}
              >
                {index + 1}
              </motion.button>
            ))}
          </motion.div>

          <motion.button
            variants={paginationButton}
            whileHover="hover"
            whileTap="tap"
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Next
            <ChevronRight size={20} className="ml-1" />
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
}