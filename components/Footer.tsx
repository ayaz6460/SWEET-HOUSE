import React from 'react';
import { Instagram, Facebook, MapPin, Phone, Mail } from 'lucide-react';
import { BAKERY_NAME, BAKERY_LOCATION, PHONE_NUMBER } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer id="visit" className="bg-bakery-900 text-bakery-100 pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <h2 className="font-serif text-2xl font-bold text-white">
              Shree Balaji Hukmichand <span className="text-accent-DEFAULT">Sweet House</span>
            </h2>
            <p className="text-bakery-400 leading-relaxed">
              Premium authentic sweets, made fresh daily with love and tradition. The pride of Jogipet.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent-DEFAULT hover:text-white transition-all duration-300">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent-DEFAULT hover:text-white transition-all duration-300">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-xl font-bold text-white mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><a href="#home" className="hover:text-accent-DEFAULT transition-colors">Home</a></li>
              <li><a href="#menu" className="hover:text-accent-DEFAULT transition-colors">Our Menu</a></li>
              <li><a href="#about" className="hover:text-accent-DEFAULT transition-colors">About Us</a></li>
              <li><a href="#visit" className="hover:text-accent-DEFAULT transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-xl font-bold text-white mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-accent-DEFAULT flex-shrink-0 mt-1" />
                <a 
                  href="https://maps.app.goo.gl/dvyFSmqZPL9NttLe8" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-accent-DEFAULT transition-colors"
                >
                  {BAKERY_LOCATION}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-accent-DEFAULT flex-shrink-0" />
                <span>{PHONE_NUMBER}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-accent-DEFAULT flex-shrink-0" />
                <span>orders@diamondbakers.it</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-serif text-xl font-bold text-white mb-6">Opening Hours</h3>
            <ul className="space-y-2">
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span>Monday - Friday</span>
                <span className="font-bold text-white">07:00 - 20:00</span>
              </li>
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span>Saturday</span>
                <span className="font-bold text-white">07:00 - 21:00</span>
              </li>
              <li className="flex justify-between pb-2">
                <span>Sunday</span>
                <span className="font-bold text-white">08:00 - 14:00</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-bakery-500">
          <p>&copy; {new Date().getFullYear()} Diamond Bakers. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Crafted with precision.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;