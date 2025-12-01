import React from 'react';
import { ChevronDown, MapPin, Clock } from 'lucide-react';
import { BAKERY_LOCATION } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1635952346904-95f2ccfcd029?auto=format&fit=crop&w=1920&q=80" 
          alt="Delicious Indian Sweets" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-bakery-900/90"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
        <span className="inline-block py-1 px-3 border border-white/30 rounded-full bg-white/10 backdrop-blur-md text-white/90 text-sm font-bold tracking-widest uppercase mb-6 animate-fade-in-down">
          Est. 1985 • Jogipet 
        </span>
        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-2xl animate-fade-in-up delay-200 opacity-0" style={{animationFillMode: 'forwards'}}>
          Shree Balaji Hukmichand <span className="text-accent-DEFAULT">Sweet House</span>
        </h1>
        <p className="text-lg md:text-2xl text-white/90 mb-10 font-light max-w-2xl mx-auto leading-relaxed animate-fade-in-up delay-300 opacity-0" style={{animationFillMode: 'forwards'}}>
          Authentic Indian sweets made with pure ghee and love. A tradition of sweetness in Jogipet.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-fade-in-up delay-500 opacity-0" style={{animationFillMode: 'forwards'}}>
          <a 
            href="#menu" 
            className="w-full sm:w-auto px-8 py-4 bg-accent-DEFAULT text-white font-bold rounded-full hover:bg-white hover:text-bakery-900 transition-all duration-300 shadow-lg hover:shadow-orange-500/20"
          >
            View Menu
          </a>
          <a 
            href="#visit" 
            className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-bakery-900 transition-all duration-300 backdrop-blur-sm"
          >
            Visit Us
          </a>
        </div>

        {/* Quick Info Bar */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 text-white/80 text-sm font-medium border-t border-white/10 pt-8 mt-8 animate-fade-in delay-700 opacity-0" style={{animationFillMode: 'forwards'}}>
          <div className="flex items-center gap-2">
            <Clock size={18} className="text-accent-light" />
            <span>Open Daily: 07:00 - 20:00</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={18} className="text-accent-light" />
            <a 
              href="https://maps.app.goo.gl/dvyFSmqZPL9NttLe8" 
              target="_blank" 
              rel="noopener noreferrer"
              className="max-w-[200px] md:max-w-none truncate hover:text-accent-light transition-colors"
            >
              {BAKERY_LOCATION}
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce text-white/50">
        <ChevronDown size={32} />
      </div>
    </section>
  );
};

export default Hero;