import React from 'react';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      title: "Home Renovations",
      description: "Complete home transformation services including structural changes, interior updates, and exterior improvements.",
      features: ["Kitchen & Bath Updates", "Flooring Installation", "Painting & Finishing", "Structural Modifications"],
      icon: "🏠"
    },
    {
      title: "Kitchen Remodeling",
      description: "Custom kitchen designs that combine functionality with beautiful aesthetics for your dream kitchen.",
      features: ["Custom Cabinetry", "Countertop Installation", "Backsplash & Tiling", "Lighting & Electrical"],
      icon: "👨‍🍳"
    },
    {
      title: "Bathroom Remodeling",
      description: "Luxurious bathroom renovations with modern fixtures, efficient layouts, and quality materials.",
      features: ["Shower & Tub Installation", "Vanity & Storage", "Plumbing Updates", "Ventilation Systems"],
      icon: "🚿"
    },
    {
      title: "Room Additions",
      description: "Expand your living space with professionally designed and constructed room additions.",
      features: ["Sunrooms", "Bedroom Additions", "Garage Conversions", "Second Story Additions"],
      icon: "➕"
    },
    {
      title: "Commercial Construction",
      description: "Professional construction services for commercial properties and business establishments.",
      features: ["Office Build-outs", "Retail Spaces", "Restaurant Construction", "Commercial Renovations"],
      icon: "🏢"
    },
    {
      title: "Custom Projects",
      description: "Specialized construction services for unique projects and custom design requirements.",
      features: ["Custom Built-ins", "Outdoor Living Spaces", "Historical Restoration", "Specialty Rooms"],
      icon: "🔧"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-center">Our Services</h1>
          <p className="text-xl text-gray-300 text-center mt-4">
            Comprehensive construction solutions for residential and commercial projects
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="p-6">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-700">
                      <span className="text-green-500 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="inline-block w-full bg-blue-600 text-white text-center py-2 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Get Quote
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="mt-16 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: "1", title: "Consultation", description: "We discuss your project needs and vision" },
              { step: "2", title: "Planning", description: "Detailed project planning and estimate" },
              { step: "3", title: "Execution", description: "Quality construction with regular updates" },
              { step: "4", title: "Completion", description: "Final walkthrough and project delivery" }
            ].map((process, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                  {process.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{process.title}</h3>
                <p className="text-gray-600 text-sm">{process.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Start Your Project?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Contact us for a free consultation and detailed estimate
          </p>
          <Link
            to="/contact"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Get Free Estimate
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Services;