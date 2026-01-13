import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <img
              src="/elipatlogo.jpg"
              alt="Elipat Services Ltd"
              className="h-14 w-auto mb-4 rounded-lg"
            />
            <p className="text-sm leading-relaxed">
              Elipat Services Ltd provides comprehensive real estate solutions
              including house management, rental services, and architectural
              design.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-poppins font-semibold text-lg mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="/" className="hover:text-[#F97316] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  className="hover:text-[#F97316] transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/properties"
                  className="hover:text-[#F97316] transition-colors"
                >
                  Properties
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  className="hover:text-[#F97316] transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="hover:text-[#F97316] transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-white font-poppins font-semibold text-lg mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin
                  size={18}
                  className="mr-2 mt-1 text-[#F97316] flex-shrink-0"
                />
                <span className="text-sm">
                  123 Real Estate , NBO , Kenya
                </span>
              </li>
              <li className="flex items-center">
                <Phone
                  size={18}
                  className="mr-2 text-[#F97316] flex-shrink-0"
                />
                <span className="text-sm">+25471234567</span>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="mr-2 text-[#F97316] flex-shrink-0" />
                <span className="text-sm">elipatltd@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {currentYear} Elipat Services Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
