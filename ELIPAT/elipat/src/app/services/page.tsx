"use client";

import { Building, Home, DraftingCompass, Check, Leaf } from "lucide-react";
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

const slideInFromLeft: Variants = {
  hidden: {
    opacity: 0,
    x: -50,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const slideInFromRight: Variants = {
  hidden: {
    opacity: 0,
    x: 50,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const iconAnimation: Variants = {
  hidden: {
    scale: 0,
    rotate: -180,
  },
  visible: {
    scale: 1,
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 15,
      delay: 0.2,
    },
  },
  hover: {
    scale: 1.1,
    rotate: 5,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 10,
    },
  },
};

const featureItem: Variants = {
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
};

const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const ctaButton: Variants = {
  hidden: {
    scale: 0.8,
    opacity: 0,
  },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
    },
  },
  hover: {
    scale: 1.05,
    boxShadow: "0 10px 30px -10px rgba(249, 115, 22, 0.5)",
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 10,
    },
  },
  tap: {
    scale: 0.95,
  },
};

// --------------------
// Page
// --------------------
export default function ServicesPage() {
  const services = [
    {
      icon: <Building size={48} className="text-[#F97316]" />,
      title: "House Management Services",
      description:
        "Comprehensive property management maintenance, tenant screening, and financial reporting.",
      features: [
        "Professional tenant screening and placement",
        "24/7 emergency maintenance coordination",
        "Detailed monthly financial reporting and analytics",
      ],
    },
    {
      icon: <Home size={48} className="text-[#F97316]" />,
      title: "Rental Services",
      description:
        "End-to-end rental solutions from listing to lease signing and tenant relations.",
      features: [
        "Strategic property marketing and listing optimization",
        "Efficient lease negotiation and signing process",
        "Ongoing tenant relationship management",
      ],
    },
    {
      icon: <DraftingCompass size={48} className="text-[#F97316]" />,
      title: "Architectural Services",
      description:
        "Design and planning services for renovations, extensions, and new constructions.",
      features: [
        "Custom architectural design and space planning",
        "Building permit acquisition and regulatory compliance",
        "Project management from concept to completion",
      ],
    },
    {
      icon: <Leaf size={48} className="text-[#F97316]" />,
      title: "Agricultural Services",
      description:
        "Design and planning services for renovations, extensions, and new constructions.",
      features: [
        "Custom architectural design and space planning",
        "Building permit acquisition and regulatory compliance",
        "Project management from concept to completion",
      ],
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-white"
    >
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="bg-gradient-to-r from-gray-900 to-gray-700 text-white py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-4xl md:text-5xl font-poppins font-bold mb-6 text-center"
          >
            Our Services
          </motion.h1>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-300 max-w-3xl text-center mx-auto"
          >
            We provide comprehensive real estate solutions tailored to meet your
            specific needs, from property management to architectural design.
          </motion.p>
        </div>
      </motion.section>

      {/* Services Sections */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-16"
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={index % 2 === 0 ? slideInFromLeft : slideInFromRight}
                whileInView="visible"
                initial="hidden"
                viewport={{ once: true, amount: 0.3 }}
                className={`flex flex-col ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } gap-8 items-center`}
              >
                {/* Icon Section */}
                <motion.div
                  className="flex-shrink-0"
                  whileHover="hover"
                >
                  <motion.div
                    variants={iconAnimation}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="w-24 h-24 bg-white shadow-lg rounded-2xl flex items-center justify-center border border-gray-100"
                  >
                    {service.icon}
                  </motion.div>
                </motion.div>

                {/* Content Section */}
                <div className="flex-1">
                  <motion.h2
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="text-3xl font-poppins font-bold text-gray-900 mb-4"
                  >
                    {service.title}
                  </motion.h2>
                  <motion.p
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-lg text-gray-600 mb-6 leading-relaxed"
                  >
                    {service.description}
                  </motion.p>
                  <ul className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <motion.li
                        key={featureIndex}
                        variants={featureItem}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        transition={{ delay: featureIndex * 0.1 }}
                        className="flex items-start"
                      >
                        <motion.div
                          whileHover={{ scale: 1.2, rotate: 90 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <Check
                            size={20}
                            className="text-[#F97316] mr-3 mt-1 flex-shrink-0"
                          />
                        </motion.div>
                        <span className="text-gray-700">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <motion.section
        variants={fadeIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="py-16 bg-gray-50"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-poppins font-bold text-gray-900 mb-6"
          >
            Ready to Get Started?
          </motion.h2>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 mb-8"
          >
            Contact us today to learn more about how our services can help you
            achieve your real estate goals.
          </motion.p>
          <motion.a
            variants={ctaButton}
            initial="hidden"
            whileInView="visible"
            whileHover="hover"
            whileTap="tap"
            viewport={{ once: true }}
            href="/contact"
            className="inline-block bg-gradient-to-r from-[#F97316] to-[#ea6a0f] text-white px-8 py-4 rounded-lg font-medium text-lg"
          >
            Contact Us
          </motion.a>
        </div>
      </motion.section>
    </motion.div>
  );
}