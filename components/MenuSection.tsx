import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';
import { useCart } from '../context/CartContext';

const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const { addToCart } = useCart();

  const categories = [
    { id: 'all', label: 'All Sweets' },
    { id: 'dry-fruit-sweets', label: 'Dry Fruit Sweets' },
    { id: 'ghee-sweets', label: 'Ghee Sweets' },
    { id: 'milk-sweets', label: 'Milk Sweets' },
    { id: 'bengali-sweets', label: 'Bengali Sweets' },
  ];

  const filteredItems = MENU_ITEMS.filter(item => {
    const categoryMatch = activeCategory === 'all' || item.category === activeCategory;
    return categoryMatch;
  });

  return (
    <section id="menu" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <span className="text-accent-DEFAULT font-bold tracking-widest uppercase text-sm mb-2 block">Premium Selection</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-bakery-900 mb-6">Signature Menu</h2>
          <p className="max-w-2xl mx-auto text-bakery-600 leading-relaxed mb-8">
            Experience the authentic taste of tradition. Artisan sweets made fresh daily using the finest ingredients.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-2 rounded-full text-sm font-bold tracking-wide transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-bakery-800 text-white shadow-lg transform scale-105'
                  : 'bg-bakery-50 text-bakery-600 hover:bg-bakery-100 hover:text-bakery-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <div 
              key={item.id} 
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-bakery-100 flex flex-col h-full animate-fade-in-up opacity-0"
              style={{animationDelay: `${index * 100}ms`, animationFillMode: 'forwards'}}
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-bakery-900 font-bold font-serif shadow-sm">
                  {item.displayPrice}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="mb-2 flex justify-between items-center">
                  <span className="text-xs font-bold text-accent-DEFAULT uppercase tracking-wider">{item.category.replace(/-/g, ' ')}</span>
                </div>
                <h3 className="font-serif text-2xl font-bold text-bakery-900 mb-3 group-hover:text-bakery-700 transition-colors">
                  {item.name}
                </h3>
                <p className="text-bakery-600 leading-relaxed mb-4 flex-1">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;