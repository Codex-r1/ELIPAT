export default function ServiceCard({ icon: Icon, title, description, link }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-100">
      {/* Icon */}
      <div className="w-14 h-14 bg-[#FFF] bg-opacity-10 rounded-lg flex items-center justify-center mb-4">
        <Icon size={28} className="text-[#F97316]" />
      </div>

      {/* Title */}
      <h3 className="font-poppins font-semibold text-xl text-gray-900 mb-3">
        {title}
      </h3>

      {/* Description */}
      <p className="text-gray-600 mb-4 leading-relaxed">{description}</p>

      {/* Learn More Link */}
      <a
        href={link}
        className="text-[#F97316] font-medium hover:text-[#ea6a0f] transition-colors duration-200 inline-flex items-center"
      >
        Learn More
        <svg
          className="w-4 h-4 ml-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </a>
    </div>
  );
}
