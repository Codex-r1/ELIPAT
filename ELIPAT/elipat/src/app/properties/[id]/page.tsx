import { properties } from "@/data/properties";
import { BedDouble, Bath, Square, MapPin, Home } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import type { Metadata } from "next";

// Define property type
interface Property {
  id: number;
  title: string;
  bedrooms: number;
  bathrooms: number;
  size: number;
  location: string;
  price: number;
  type: string;
}

// Generate metadata for SEO
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const property = properties.find((p) => p.id === parseInt(id));
  
  return {
    title: property ? `${property.title} - Elipat Properties` : "Property Not Found",
    description: property 
      ? `View details for ${property.title} in ${property.location}. ${property.bedrooms} bedrooms, ${property.bathrooms} bathrooms, ${property.size} sqft.`
      : "Property not found",
  };
}

export default async function PropertyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  // Await the params promise
  const { id } = await params;
  const property = properties.find((p) => p.id === parseInt(id));

  if (!property) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-3xl font-poppins font-bold text-gray-900">
          Property not found
        </h1>
        <p className="text-gray-600 mt-4">
          The property you are looking for does not exist.
        </p>
        <a
          href="/properties"
          className="inline-block mt-6 bg-[#F97316] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#ea6a0f] transition-colors duration-200"
        >
          View All Properties
        </a>
      </div>
    );
  }

  return (
    <div className="bg-white">
      {/* Image Gallery Placeholder */}
      <section className="bg-gray-200 h-96 flex items-center justify-center">
        <span className="text-gray-400 text-lg">Property Image Gallery</span>
      </section>

      {/* Property Details */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <h1 className="text-4xl font-poppins font-bold text-gray-900 mb-4">
                {property.title}
              </h1>

              <div className="flex items-center text-gray-600 mb-6">
                <MapPin size={20} className="mr-2 text-[#F97316]" />
                <span className="text-lg">{property.location}</span>
              </div>

              <div className="flex items-center mb-8">
                <span className="text-4xl font-poppins font-bold text-gray-900">
                  ${property.price.toLocaleString()}
                </span>
                <span className="text-xl text-gray-500 ml-2">/month</span>
              </div>

              {/* Key Features */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <BedDouble size={24} className="text-[#F97316] mb-2" />
                  <p className="text-2xl font-semibold text-gray-900">
                    {property.bedrooms}
                  </p>
                  <p className="text-sm text-gray-600">Bedrooms</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <Bath size={24} className="text-[#F97316] mb-2" />
                  <p className="text-2xl font-semibold text-gray-900">
                    {property.bathrooms}
                  </p>
                  <p className="text-sm text-gray-600">Bathrooms</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <Square size={24} className="text-[#F97316] mb-2" />
                  <p className="text-2xl font-semibold text-gray-900">
                    {property.size.toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-600">Square Feet</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <Home size={24} className="text-[#F97316] mb-2" />
                  <p className="text-2xl font-semibold text-gray-900">
                    {property.type}
                  </p>
                  <p className="text-sm text-gray-600">Type</p>
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h2 className="text-2xl font-poppins font-bold text-gray-900 mb-4">
                  Description
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  This beautiful {property.type.toLowerCase()} offers{" "}
                  {property.bedrooms} bedrooms and {property.bathrooms}{" "}
                  bathrooms across {property.size.toLocaleString()} square feet of thoughtfully
                  designed living space. Located in the desirable{" "}
                  {property.location} area, this property combines modern
                  amenities with classic charm.
                </p>
                <p className="text-gray-600 leading-relaxed mt-4">
                  Features include updated kitchen, spacious living areas, ample
                  natural light, and convenient access to local amenities.
                  Perfect for those seeking comfort and style in a prime
                  location.
                </p>
              </div>

              {/* Additional Features */}
              <div>
                <h2 className="text-2xl font-poppins font-bold text-gray-900 mb-4">
                  Features & Amenities
                </h2>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {[
                    "Modern Kitchen",
                    "Hardwood Floors",
                    "Central Heating",
                    "Air Conditioning",
                    "Parking Available",
                    "Pet Friendly",
                    "Washer/Dryer",
                    "High-Speed Internet",
                  ].map((feature, index) => (
                    <li key={index} className="flex items-center text-gray-700">
                      <span className="w-2 h-2 bg-[#F97316] rounded-full mr-3"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar - Contact Agent */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 p-6 rounded-lg sticky top-24">
                <h3 className="text-xl font-poppins font-bold text-gray-900 mb-4">
                  Contact Agent
                </h3>
                <ContactForm />
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <a
                    href="/properties"
                    className="block w-full text-center bg-white border-2 border-[#F97316] text-[#F97316] px-6 py-3 rounded-lg font-medium hover:bg-[#F97316] hover:text-white transition-colors duration-200"
                  >
                    Back to Properties
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}