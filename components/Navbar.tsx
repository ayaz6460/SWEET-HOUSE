import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cart, toggleCart } = useCart();

  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Menu', href: '#menu' },
    { name: 'About', href: '#about' },
    { name: 'Visit', href: '#visit' },
  ];

  return (
    <div className="fixed top-0 left-0 w-full z-50 animate-fade-in-down">
      <div className="bg-yellow-600 text-white text-center py-2 px-4 text-sm font-medium">
        Note: This is only a demo website. Information or images may not be accurate.
      </div>
      <nav 
        className={`w-full transition-all duration-300 ${
          isScrolled || isMobileMenuOpen ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'
        }`}
      >
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="relative z-50 group">
          <span className={`font-serif text-2xl font-bold transition-colors ${
            isScrolled || isMobileMenuOpen ? 'text-bakery-900' : 'text-white'
          }`}>
            Shree Balaji Hukmichand Sweet House 
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={`text-sm font-bold uppercase tracking-wider hover:text-accent-DEFAULT transition-colors ${
                isScrolled ? 'text-bakery-800' : 'text-white/90'
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-4 md:hidden">
          <button 
            className="relative z-50 text-bakery-800 p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X size={24} className={isScrolled || isMobileMenuOpen ? 'text-bakery-900' : 'text-white'} />
            ) : (
              <Menu size={24} className={isScrolled ? 'text-bakery-900' : 'text-white'} />
            )}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        <div className={`fixed inset-0 bg-white z-40 transform transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        } md:hidden`}>
          <div className="flex flex-col items-center justify-center h-full space-y-8">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href}
                className="font-serif text-3xl text-bakery-900 hover:text-accent-DEFAULT transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
    </div>
  );
};

export default Navbar;