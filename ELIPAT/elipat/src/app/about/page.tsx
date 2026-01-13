"use client";
import { Users, Target, Award } from "lucide-react";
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

const scaleIn: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.9,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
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

const teamCardAnimation: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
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
    y: -8,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 20,
    },
  },
};

const valueCardAnimation: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
    },
  },
  hover: {
    scale: 1.03,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 15,
    },
  },
};

const iconAnimation: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.5,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 15,
    },
  },
  hover: {
    rotate: 10,
    scale: 1.1,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 10,
    },
  },
};

const paragraphStagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const paragraphItem: Variants = {
  hidden: {
    opacity: 0,
    y: 10,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
    },
  },
};

// --------------------
// Page
// --------------------
export default function AboutPage() {
  const teamMembers = [
    {
      name: "Lorem Ipsum",
      role: "Founder & CEO",
      image: "https://via.placeholder.com/300x300",
    },
    {
      name: "Lorem Dolor",
      role: "Head of Property Management",
      image: "https://via.placeholder.com/300x300",
    },
    {
      name: "Lorem Sit",
      role: "Lead Architect",
      image: "https://via.placeholder.com/300x300",
    },
  ];

  const values = [
    {
      icon: Users,
      title: "Client-Focused",
      description:
        "We put our clients at the heart of everything we do, ensuring personalized service and exceptional results.",
    },
    {
      icon: Target,
      title: "Excellence",
      description:
        "We strive for excellence in every project, maintaining the highest standards of quality and professionalism.",
    },
    {
      icon: Award,
      title: "Innovation",
      description:
        "We embrace innovative solutions and modern approaches to meet the evolving needs of the real estate market.",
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
            About Elipat Services Ltd
          </motion.h1>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-300 max-w-3xl text-center mx-auto"
          >
            Your trusted partner in real estate solutions
          </motion.p>
        </div>
      </motion.section>

      {/* Company Story */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl font-poppins font-bold text-gray-900 mb-8 center text-center"
          >
            Our Story
          </motion.h2>
          
          <motion.div
            variants={paragraphStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6 text-lg text-gray-600 leading-relaxed"
          >
            <motion.p variants={paragraphItem}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam rem aperiam fugiat quo, eum ex?
            </motion.p>
            <motion.p variants={paragraphItem}>
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Error earum quam iste non sit? Illum itaque, maxime, suscipit, molestias odio possimus fuga officiis quaerat nostrum nesciunt assumenda. Dolores, id iste?
            </motion.p>
            <motion.p variants={paragraphItem}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore id in consequuntur rerum a ratione.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-10 md:py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl font-poppins font-bold text-gray-900 text-center mb-12"
          >
            Our Leadership Team
          </motion.h2>
          
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                variants={teamCardAnimation}
                whileHover="hover"
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
              >
                <motion.div
                  variants={scaleIn}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-gray-200 to-gray-300 h-64 flex items-center justify-center"
                >
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="text-gray-400"
                  >
                    Team Member Photo
                  </motion.div>
                </motion.div>
                <div className="p-6 text-center">
                  <motion.h3
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="font-poppins font-semibold text-xl text-gray-900 mb-2"
                  >
                    {member.name}
                  </motion.h3>
                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="text-[#F97316] font-medium"
                  >
                    {member.role}
                  </motion.p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl font-poppins font-bold text-gray-900 text-center mb-12"
          >
            Our Values
          </motion.h2>
          
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  variants={valueCardAnimation}
                  whileHover="hover"
                  className="text-center p-6 bg-gray-50 rounded-xl hover:bg-white hover:shadow-lg transition-all"
                >
                  <motion.div
                    variants={iconAnimation}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    whileHover="hover"
                    className="w-16 h-16 bg-[#fff] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4"
                  >
                    <Icon size={32} className="text-[#F97316]" />
                  </motion.div>
                  
                  <motion.h3
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="font-poppins font-semibold text-xl text-gray-900 mb-3"
                  >
                    {value.title}
                  </motion.h3>
                  
                  <motion.p
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-gray-600 leading-relaxed"
                  >
                    {value.description}
                  </motion.p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}