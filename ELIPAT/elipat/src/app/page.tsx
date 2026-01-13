"use client";

import PropertyCard from "@/components/PropertyCard";
import ServiceCard from "@/components/ServiceCard";
import { Building, Home, DraftingCompass, Leaf, ArrowRight, Search, Shield, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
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
      duration: 0.6,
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

const scaleIn: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.9,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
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

interface Property {
  id: number;
  title: string;
  bedrooms: number;
  bathrooms: number;
  size: number;
  location: string;
  price: number;
}

interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  link: string;
}

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}


export default function HomePage() {
  const featuredProperties: Property[] = [
    {
      id: 1,
      title: "Modern Apartment",
      bedrooms: 2,
      bathrooms: 2,
      size: 1200,
      location: "Ngong",
      price: 250,
    },
    {
      id: 2,
      title: "Luxury Bungalow",
      bedrooms: 4,
      bathrooms: 3,
      size: 2800,
      location: "Nakuru",
      price: 420,
    },
    {
      id: 3,
      title: "City Studio Apartment",
      bedrooms: 1,
      bathrooms: 1,
      size: 650,
      location: "Westlands",
      price: 180,
    },
    {
      id: 4,
      title: "Family Townhouse",
      bedrooms: 3,
      bathrooms: 2,
      size: 2000,
      location: "Ruiru",
      price: 320,
    },
  ];

  const services: Service[] = [
    {
      icon: Building,
      title: "House Management",
      description:
        "Professional property management including maintenance, tenant screening, and financial reporting.",
      link: "/services",
    },
    {
      icon: Home,
      title: "Rental Services",
      description:
        "Complete rental solutions from listing optimization to tenant relations and lease management.",
      link: "/services",
    },
    {
      icon: DraftingCompass,
      title: "Architectural Services",
      description:
        "Custom design and planning for renovations, extensions, and new construction projects.",
      link: "/services",
    },
    {
      icon: Leaf,
      title: "Agricultural Services",
      description:
        "Sustainable agricultural planning and land management for optimal productivity and use.",
      link: "/services",
    },
  ];

  const features: Feature[] = [
    {
      icon: Search,
      title: "Easy Property Search",
      description: "Find your perfect property with our advanced search filters and virtual tours.",
    },
    {
      icon: Shield,
      title: "Trusted & Verified",
      description: "All properties and services are thoroughly vetted for quality and authenticity.",
    },
    {
      icon: Users,
      title: "Expert Support",
      description: "Our team of professionals is always ready to guide you through every step.",
    },
  ];

  return (
    <div className="bg-white overflow-hidden">
      {/* ---------------- Hero Section ---------------- */}
      <section className="relative min-h-[90vh] bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00eiIvPjwvZz48L2c+PC9zdmc+')]"></div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={slideInFromLeft}
              className="text-left"
            >
              <motion.div
                variants={fadeUp}
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6"
              >
                <div className="w-2 h-2 bg-[#F97316] rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">Trusted Real Estate Partner</span>
              </motion.div>
              
              <motion.h1
                variants={fadeUp}
                className="text-4xl md:text-5xl lg:text-6xl font-poppins font-bold mb-6 leading-tight"
              >
                Find Your <span className="text-[#F97316]">Dream</span> Property in Kenya
              </motion.h1>
              
              <motion.p
                variants={fadeUp}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed"
              >
                Discover exceptional properties with comprehensive management and architectural services tailored to your needs. Experience the future of real estate in Kenya.
              </motion.p>

              <motion.div
                variants={staggerContainer}
                className="flex flex-col sm:flex-row gap-4"
              >
                <motion.a
                  variants={fadeUp}
                  href="/properties"
                  whileHover={{ y: -4, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group bg-gradient-to-r from-[#F97316] to-orange-500 text-white px-8 py-4 rounded-xl font-medium text-lg inline-flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-orange-500/25 transition-all duration-300"
                >
                  Browse Properties
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                </motion.a>

                <motion.a
                  variants={fadeUp}
                  transition={{ delay: 0.1 }}
                  href="/services"
                  whileHover={{ y: -4, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  
                  className="group bg-white/10 backdrop-blur-sm text-white border border-white/20 px-8 py-4 rounded-xl font-medium text-lg inline-flex items-center justify-center hover:bg-white/20 transition-all duration-300"
                >
                  View Services
                </motion.a>
              </motion.div>

              <motion.div
                variants={fadeIn}
                transition={{ delay: 0.6 }}
                className="mt-12 grid grid-cols-3 gap-6"
              >
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#F97316] mb-1">500+</div>
                  <div className="text-sm text-gray-400">Properties Listed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#F97316] mb-1">15+</div>
                  <div className="text-sm text-gray-400">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#F97316] mb-1">98%</div>
                  <div className="text-sm text-gray-400">Client Satisfaction</div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={slideInFromRight}
              className="hidden lg:block"
            >
              <div className="relative">
                <div className="absolute -top-6 -left-6 w-64 h-64 bg-gradient-to-br from-[#F97316]/20 to-transparent rounded-3xl blur-xl"></div>
                <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-8 shadow-2xl border border-white/10">
                  {/* You can add a property image carousel or hero image here */}
                  <div className="aspect-video bg-gradient-to-br from-gray-700 to-gray-800 rounded-2xl flex items-center justify-center">
                    <div className="text-center p-8">
                      <Building size={64} className="text-[#F97316] mx-auto mb-4" />
                      <h3 className="text-2xl font-bold mb-2">Premium Properties</h3>
                      <p className="text-gray-400">Discover luxury living across Kenya</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-gradient-to-tr from-blue-500/20 to-transparent rounded-3xl blur-xl"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ---------------- Features ---------------- */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2 bg-[#F97316]/10 text-[#F97316] px-4 py-2 rounded-full mb-4"
            >
              <div className="w-2 h-2 bg-[#F97316] rounded-full"></div>
              <span className="font-medium">Why Choose Us</span>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl font-poppins font-bold text-gray-900 mb-6"
            >
              Your Trusted Real Estate Partner
            </motion.h2>
            <motion.p
              variants={fadeUp}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-600 max-w-3xl mx-auto"
            >
              We combine expertise with innovation to deliver exceptional real estate solutions
            </motion.p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  className="w-16 h-16 bg-gradient-to-br from-[#F97316] to-orange-500 rounded-2xl flex items-center justify-center mb-6 group-hover:shadow-lg"
                >
                  <feature.icon size={28} className="text-white" />
                </motion.div>
                <h3 className="text-xl font-poppins font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ---------------- Featured Properties ---------------- */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 bg-[#F97316]/10 text-[#F97316] px-4 py-2 rounded-full mb-4"
              >
                <div className="w-2 h-2 bg-[#F97316] rounded-full"></div>
                <span className="font-medium">Premium Listings</span>
              </motion.div>
              <motion.h2
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-3xl md:text-4xl font-poppins font-bold text-gray-900"
              >
                Featured Properties
              </motion.h2>
              <motion.p
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-lg text-gray-600 mt-2"
              >
                Handpicked selection of premium properties
              </motion.p>
            </div>
            <motion.a
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              href="/properties"
              className="group inline-flex items-center gap-2 text-[#F97316] font-medium mt-4 md:mt-0 hover:gap-3 transition-all"
            >
              View All Properties
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {featuredProperties.map((property) => (
              <motion.div
                key={property.id}
                variants={scaleIn}
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="h-full"
              >
                <PropertyCard property={property} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ---------------- Services ---------------- */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2 bg-[#F97316]/10 text-[#F97316] px-4 py-2 rounded-full mb-4"
            >
              <div className="w-2 h-2 bg-[#F97316] rounded-full"></div>
              <span className="font-medium">Our Expertise</span>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl font-poppins font-bold text-gray-900 mb-6"
            >
              Comprehensive Services
            </motion.h2>
            <motion.p
              variants={fadeUp}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-600 max-w-3xl mx-auto"
            >
              From property management to architectural design, we cover all your real estate needs
            </motion.p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={fadeUp}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="h-full"
              >
                <ServiceCard
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  link={service.link}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F97316] via-orange-500 to-amber-500"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-10"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center"
          >
            <motion.h2
              variants={fadeUp}
              className="text-3xl md:text-4xl lg:text-5xl font-poppins font-bold text-white mb-6"
            >
              Ready to Begin Your Journey?
            </motion.h2>
            <motion.p
              variants={fadeUp}
              transition={{ delay: 0.1 }}
              className="text-xl text-white/90 mb-8 max-w-2xl mx-auto"
            >
              Let our expert team help you discover the perfect property that meets all your requirements
            </motion.p>
            <motion.div
              variants={staggerContainer}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.a
                variants={fadeUp}
                href="/contact"
                whileHover={{ y: -4, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group bg-white text-[#F97316] px-8 py-4 rounded-xl font-medium text-lg inline-flex items-center justify-center gap-2 hover:shadow-xl transition-all duration-300"
              >
                Contact Us Today
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </motion.a>
              
              <motion.a
                variants={fadeUp}
                transition={{ delay: 0.1 }}
                href="/properties"
                whileHover={{ y: -4, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-medium text-lg inline-flex items-center justify-center hover:bg-white/10 transition-all duration-300"
              >
                Browse Properties
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}