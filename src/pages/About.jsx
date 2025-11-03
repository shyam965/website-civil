import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-center">About Johnson Contracting</h1>
          <p className="text-xl text-gray-300 text-center mt-4">Building dreams since 2003</p>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
            <p className="text-lg text-gray-600 mb-6">
              Founded in 2003 by John Johnson, Johnson Contracting began as a small family business 
              with a simple mission: to provide quality construction services with integrity and 
              professionalism. What started as a one-man operation has grown into a trusted team 
              of skilled professionals serving the community for over two decades.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              Our commitment to excellence, attention to detail, and dedication to customer 
              satisfaction has earned us a reputation as one of the most reliable contracting 
              companies in the region. We take pride in transforming our clients' visions into 
              reality, whether it's a simple renovation or a complex custom build.
            </p>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-900 mb-3">Our Mission</h3>
              <p className="text-blue-800">
                "To deliver exceptional construction services through quality craftsmanship, 
                transparent communication, and unwavering commitment to our clients' satisfaction."
              </p>
            </div>
          </div>

          {/* Stats Section */}
          <div className="bg-gray-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">By The Numbers</h3>
            <div className="grid grid-cols-2 gap-6">
              {[
                { number: "20+", label: "Years Experience" },
                { number: "500+", label: "Projects Completed" },
                { number: "100%", label: "Client Satisfaction" },
                { number: "50+", label: "Repeat Clients" }
              ].map((stat, index) => (
                <div key={index} className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <div className="text-3xl font-bold text-blue-600 mb-2">{stat.number}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team Values */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Quality",
                description: "We never compromise on quality. Every project receives the same level of attention to detail and craftsmanship.",
                icon: "⭐"
              },
              {
                title: "Integrity",
                description: "Honest pricing, transparent communication, and doing what's right for our clients.",
                icon: "🤝"
              },
              {
                title: "Reliability",
                description: "We show up on time, complete projects on schedule, and stand behind our work.",
                icon: "⏰"
              }
            ].map((value, index) => (
              <div key={index} className="text-center p-6">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;