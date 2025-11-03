import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="bg-blue-600 text-white p-2 rounded-lg">
                <span className="text-xl font-bold">JC</span>
              </div>
              <span className="ml-3 text-xl font-bold">Johnson Contracting</span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Professional contracting services with over 20 years of experience. 
              Quality workmanship guaranteed for all your construction needs.
            </p>
            <div className="text-gray-300">
              <p>📞 (555) 123-4567</p>
              <p>📧 info@johnsoncontracting.com</p>
              <p>📍 123 Construction Ave, Build City, BC 12345</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Home Renovations</li>
              <li>Kitchen Remodeling</li>
              <li>Bathroom Remodeling</li>
              <li>Room Additions</li>
              <li>Commercial Construction</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
          <p>&copy; 2024 Johnson Contracting. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;