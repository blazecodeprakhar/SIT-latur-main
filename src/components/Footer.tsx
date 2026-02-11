import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, MapPin, Phone, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  const offices = [
    {
      city: 'Latur (Head Office)',
      address: 'Shop No.02, Avanti Nagar Ring Road, Beside Kailash Bar, Opp. MIDC Police Station, MIDC, Latur, Maharashtra – 413512',
      phone: '+91 8178840574',
      type: 'Head Office'
    },
    {
      city: 'Latur (Branch)',
      address: 'Shop No.2, Opp. MIDC Police Station, Barshi Road, Latur',
      phone: '9599819109',
      type: 'Branch'
    },
    {
      city: 'Yavatmal',
      address: 'Opp. MSEB Office, Arni Road, Yavatmal',
      phone: '9881376413',
      type: 'Branch'
    },
    {
      city: 'Sangli',
      address: 'Sukhnidhye, MRK Avenue, Shantiban Chowk, 100 Feet Rd, near Sejal Auto, Vishrambag, Sangli',
      phone: '7521927711',
      type: 'Branch'
    }
  ];

  return (
    <footer className="bg-gray-900 text-white border-t border-gray-800">
      <div className="container mx-auto px-4 md:px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* About */}
          <div className="space-y-6">
            <div>
              <h3 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-orange-500 mb-4">
                SIT For Holidays
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                South International Travels (SIT) offers seamless travel experiences, top-tier service, and a versatile fleet tailored to your every need.
              </p>
            </div>
            <div className="flex space-x-3">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="bg-gray-800 p-2.5 rounded-lg text-gray-400 hover:text-white hover:bg-red-600 transition-all duration-300"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6 border-b-2 border-red-600 pb-2 inline-block">Quick Links</h3>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Contact Us'].map((item) => (
                <li key={item}>
                  <a href={`/${item.toLowerCase().replace(' ', '-')}`} className="text-gray-400 hover:text-red-500 transition-colors flex items-center group">
                    <span className="w-0 group-hover:w-2 transition-all duration-300 h-0.5 bg-red-500 mr-0 group-hover:mr-2"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Destinations */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6 border-b-2 border-red-600 pb-2 inline-block">Destinations</h3>
            <ul className="space-y-3">
              {['Rajasthan', 'Kashmir', 'Goa', 'Thailand', 'Dubai', 'Singapore'].map((item) => (
                <li key={item}>
                  <a href={`/destinations/${item.toLowerCase()}`} className="text-gray-400 hover:text-red-500 transition-colors flex items-center group">
                    <span className="w-0 group-hover:w-2 transition-all duration-300 h-0.5 bg-red-500 mr-0 group-hover:mr-2"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact (Simplified) */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6 border-b-2 border-red-600 pb-2 inline-block">Get in Touch</h3>
            <ul className="space-y-5">
              <li className="flex items-start">
                <div className="bg-red-900/20 p-3 rounded-lg mr-4 text-red-500 flex-shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-white font-medium text-sm mb-1">Call Anytime</h4>
                  <p className="text-gray-400 text-sm font-medium">+91 8178840574</p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="bg-red-900/20 p-3 rounded-lg mr-4 text-red-500 flex-shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-white font-medium text-sm mb-1">Email Support</h4>
                  <p className="text-gray-400 text-sm break-all">southinternationaltravels@gmail.com</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Office Locations Grid */}
        <div className="border-t border-gray-800 pt-10 pb-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-white">Our Office Locations</h3>
            <span className="hidden md:block h-px flex-1 bg-gray-800 ml-6"></span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {offices.map((office, index) => (
              <div key={index} className="bg-gray-800/40 p-6 rounded-xl border border-gray-700 hover:border-red-500/50 hover:bg-gray-800 transition-all duration-300 group relative overflow-hidden">
                <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                  <MapPin className="h-24 w-24 text-red-500 -mr-4 -mt-4 transform rotate-12" />
                </div>

                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-4">
                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${office.type === 'Head Office'
                        ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                        : 'bg-gray-700 text-gray-300 border border-gray-600'
                      }`}>
                      {office.type}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-white mb-3 group-hover:text-red-400 transition-colors">
                    {office.city.split('(')[0].trim()}
                  </h4>

                  <p className="text-gray-400 text-sm mb-4 leading-relaxed h-12 overflow-hidden line-clamp-2" title={office.address}>
                    {office.address}
                  </p>

                  <div className="flex items-center pt-4 border-t border-gray-700/50">
                    <Phone className="h-4 w-4 mr-2 text-red-500" />
                    <span className="text-sm text-gray-300 group-hover:text-white transition-colors">{office.phone}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
            <p>&copy; {new Date().getFullYear()} SIT For Holidays. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="/privacy" className="hover:text-red-500 transition-colors">Privacy Policy</a>
              <a href="/terms" className="hover:text-red-500 transition-colors">Terms of Service</a>
              <a href="/faq" className="hover:text-red-500 transition-colors">FAQ</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;