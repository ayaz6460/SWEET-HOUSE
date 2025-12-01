import React from 'react';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-bakery-50 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image Grid */}
          <div className="w-full lg:w-1/2 relative animate-slide-in-left opacity-0" style={{animationFillMode: 'forwards', animationDelay: '0.5s'}}>
            <div className="relative z-10 grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80" 
                alt="Kaju Katli preparation" 
                className="w-full h-64 md:h-80 object-cover rounded-2xl shadow-xl transform translate-y-8 hover:scale-105 transition-transform duration-700"
              />
              <img 
                src="https://images.unsplash.com/photo-1589119908995-c6837fa14848?auto=format&fit=crop&w=800&q=80" 
                alt="Fresh Gulab Jamun" 
                className="w-full h-64 md:h-80 object-cover rounded-2xl shadow-xl hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-accent-light/20 rounded-full blur-3xl z-0 animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-60 h-60 bg-bakery-300/20 rounded-full blur-3xl z-0 animate-pulse delay-700"></div>
          </div>

          {/* Content */}
          <div className="w-full lg:w-1/2 animate-slide-in-right opacity-0" style={{animationFillMode: 'forwards', animationDelay: '0.5s'}}>
            <span className="text-accent-DEFAULT font-bold tracking-widest uppercase text-sm mb-2 block">Our Story</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-bakery-900 mb-8 leading-tight">
              A Tradition of Sweetness <br/> Since 1985
            </h2>
            <div className="space-y-6 text-bakery-700 text-lg leading-relaxed">
              <p>
                At <span className="font-bold text-bakery-900">Shree Balaji Hukmichand Sweet House</span>, we believe that sweets are the essence of every celebration. Founded over three decades ago in Jogipet, our sweet house has been serving authentic flavors that bring joy to every occasion.
              </p>
              <p>
                We use only the finest ingredients: pure ghee, fresh milk, premium nuts, and saffron. Our recipes have been passed down through generations, ensuring that every bite is a taste of tradition.
              </p>
              <p>
                Whether you're looking for a box of Kaju Katli for a festival or a warm Gulab Jamun for a treat, you are getting the finest quality sweets in town.
              </p>
            </div>

            <div className="mt-10 flex items-center gap-8">
              <div className="flex flex-col">
                <span className="font-serif text-4xl font-bold text-bakery-900">35+</span>
                <span className="text-sm text-bakery-500 font-bold uppercase tracking-wider">Years Serving</span>
              </div>
              <div className="w-px h-12 bg-bakery-200"></div>
              <div className="flex flex-col">
                <span className="font-serif text-4xl font-bold text-bakery-900">100%</span>
                <span className="text-sm text-bakery-500 font-bold uppercase tracking-wider">Natural Yeast</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;