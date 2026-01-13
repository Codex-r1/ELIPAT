import { BedDouble, Bath, Square, MapPin } from "lucide-react";

export default function PropertyCard({ property }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      {/* Image Placeholder */}
      <div className="bg-gray-200 h-48 w-full flex items-center justify-center">
        <span className="text-gray-400">Property Image</span>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-poppins font-semibold text-xl text-gray-900 mb-3">
          {property.title}
        </h3>

        {/* Features */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="flex items-center text-gray-600 text-sm">
            <BedDouble size={18} className="mr-2 text-[#F97316]" />
            <span>{property.bedrooms} Beds</span>
          </div>
          <div className="flex items-center text-gray-600 text-sm">
            <Bath size={18} className="mr-2 text-[#F97316]" />
            <span>{property.bathrooms} Baths</span>
          </div>
          <div className="flex items-center text-gray-600 text-sm">
            <Square size={18} className="mr-2 text-[#F97316]" />
            <span>{property.size} sqft</span>
          </div>
          <div className="flex items-center text-gray-600 text-sm">
            <MapPin size={18} className="mr-2 text-[#F97316]" />
            <span>{property.location}</span>
          </div>
        </div>

        {/* Price and Button */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <div>
            <span className="text-1xl font-poppins font-bold text-gray-900">
              Ksh.{property.price}
            </span>
            <span className="text-gray-500 text-sm">/month</span>
          </div>
          <a
            href={`/properties/Ksh.{property.id}`}
            className="bg-[#F97316] text-white px-3 py-1 rounded-lg font-medium hover:bg-[#ea6a0f] transition-colors duration-200"
          >
            View Details
          </a>
        </div>
      </div>
    </div>
  );
}
