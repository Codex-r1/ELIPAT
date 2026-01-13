"use client";
import { MapPin, Phone, Mail, Clock, Globe, MessageSquare } from "lucide-react";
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
      staggerChildren: 0.1,
    },
  },
};

const contactCard: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.8,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      type: "spring",
      stiffness: 100,
      damping: 15,
    },
  },
  hover: {
    scale: 1.03,
    y: -5,
    boxShadow: "0 15px 35px -10px rgba(249, 115, 22, 0.15)",
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 20,
    },
  },
};

const iconAnimation: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.5,
    rotate: -90,
  },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 15,
    },
  },
  hover: {
    scale: 1.2,
    rotate: 10,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 10,
    },
  },
};

const mapAnimation: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
  hover: {
    scale: 1.02,
    boxShadow: "0 20px 40px -15px rgba(0, 0, 0, 0.1)",
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 20,
    },
  },
};

// --------------------
// Page
// --------------------
export default function ContactPage() {
  const contactDetails = [
    {
      icon: MapPin,
      title: "Our Location",
      content: "123 Real Estate Plaza\nNairobi CBD, Nairobi 00100\nKenya",
      color: "from-orange-500 to-amber-500",
      link: "https://goo.gl/maps/xyz123",
      linkText: "Call for Directions"
    },
    {
      icon: Phone,
      title: "Call Us",
      content: "+254 798 654 321\n+254 711 222 333",
      color: "from-emerald-500 to-green-500",
      link: "tel:+254798654321",
      linkText: "Tap to Call"
    },
    {
      icon: Mail,
      title: "Email Us",
      content: "elipatltd@gmail.com",
      color: "from-blue-500 to-cyan-500",
      link: "mailto:elipatltd@gmail.com",
      linkText: "Send an Email"
    },
    {
      icon: Clock,
      title: "Business Hours",
      content: "Mon-Fri: 9:00 AM - 6:00 PM\nSat: 10:00 AM - 4:00 PM\nSun: By Appointment Only",
      color: "from-purple-500 to-pink-500",
      link: null,
      linkText: null
    },
    {
      icon: Globe,
      title: "Website",
      content: "www.elipatservices.com",
      color: "from-indigo-500 to-purple-500",
      link: "https://www.elipatservices.com",
      linkText: "Visit Website"
    },
    {
      icon: MessageSquare,
      title: "Social Media",
      content: "Follow us for updates\nand property listings",
      color: "from-rose-500 to-pink-500",
      link: null,
      linkText: "Connect With Us"
    }
  ];
const googleMapsEmbedUrl="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d41876.629769667605!2d2.529925267423566!3d49.00507971591334!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e63e038e4ccf5b%3A0x42be0982f5ba62c!2sParis%20Charles%20de%20Gaulle%20Airport!5e0!3m2!1sen!2ske!4v1767278607415!5m2!1sen!2ske", width="600", height="450" ,style="border:0;" ,allowfullscreen="", loading="lazy", referrerpolicy="no-referrer-when-downgrade";
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-b from-gray-50 to-white min-h-screen"
    >
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white py-20 overflow-hidden"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00eiIvPjwvZz48L2c+PC9zdmc+')]"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-center"
          >
            <motion.h1
              variants={fadeUp}
              className="text-4xl md:text-5xl lg:text-6xl font-poppins font-bold mb-6"
            >
              Get in <span className="text-[#F97316]">Touch</span>
            </motion.h1>
            <motion.p
              variants={fadeUp}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-300 max-w-2xl mx-auto mb-8"
            >
              Reach out to us anytime. Our team is ready to assist with all your property needs.
            </motion.p>
            <motion.div
              variants={fadeUp}
              transition={{ delay: 0.4 }}
              className="w-24 h-1 bg-[#F97316] mx-auto rounded-full"
            />
          </motion.div>
        </div>
      </motion.section>

      {/* Contact Cards Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-poppins font-bold text-gray-900 mb-4"
            >
              How to Reach Us
            </motion.h2>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-gray-600 max-w-2xl mx-auto"
            >
              Choose your preferred method of contact. We're here to help.
            </motion.p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
          >
            {contactDetails.map((detail, index) => (
              <motion.div
                key={index}
                variants={contactCard}
                whileHover="hover"
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
              >
                <motion.div
                  variants={iconAnimation}
                  whileHover="hover"
                  className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${detail.color} flex items-center justify-center mb-6 mx-auto shadow-lg`}
                >
                  <detail.icon size={32} className="text-white" />
                </motion.div>

                <motion.h3
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  className="text-xl font-poppins font-bold text-gray-900 text-center mb-4"
                >
                  {detail.title}
                </motion.h3>

                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="text-gray-600 text-center whitespace-pre-line mb-6 leading-relaxed"
                >
                  {detail.content}
                </motion.p>

                {detail.link && (
                  <motion.a
                    href={detail.link}
                    target={detail.link.includes('http') ? "_blank" : undefined}
                    rel={detail.link.includes('http') ? "noopener noreferrer" : undefined}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`block text-center px-6 py-3 rounded-xl font-medium transition-all duration-300 bg-gradient-to-r ${detail.color} text-white hover:shadow-lg`}
                  >
                    {detail.linkText}
                  </motion.a>
                )}
              </motion.div>
            ))}
          </motion.div>

          {/* Map Section */}
          <div className="mt-8">
            <motion.div
              variants={scaleIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-center mb-8"
            >
              <motion.h2
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-3xl font-poppins font-bold text-gray-900 mb-4"
              >
                Find Us Here
              </motion.h2>
              <motion.p
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-gray-600"
              >
                Visit our office at the heart of Nairobi
              </motion.p>
            </motion.div>

            <motion.div
              variants={mapAnimation}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover="hover"
              className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl"
            >
            
              {/* Google Maps Embed */}
          <iframe
            src={googleMapsEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0"
            title="Elipat Services Location"
          />
            </motion.div>

            {/* Quick Contact CTA */}
            <motion.div
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-12 text-center"
            >
              <div className="inline-flex flex-col md:flex-row gap-4 items-center bg-gradient-to-r from-orange-50 to-amber-50 px-8 py-6 rounded-2xl shadow-lg">
                <div className="text-left">
                  <h3 className="font-poppins font-bold text-gray-900 text-lg mb-1">Need Immediate Assistance?</h3>
                  <p className="text-gray-600">Call our hotline now</p>
                </div>
                <motion.a
                  href="tel:+254798654321"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 bg-[#F97316] text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
                >
                  <Phone size={20} />
                  +254 798 654 321
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}