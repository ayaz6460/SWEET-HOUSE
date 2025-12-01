import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import { CartProvider } from './context/CartContext';

const App: React.FC = () => {
  return (
    <CartProvider>
      <div className="min-h-screen bg-bakery-50 relative">
        {/* Watermark */}
        <div className="fixed inset-0 z-[9999] pointer-events-none flex items-center justify-center overflow-hidden">
          <div className="absolute transform -rotate-45 text-[12vw] font-black text-gray-900/10 whitespace-nowrap select-none border-4 border-gray-900/10 p-4 rounded-xl">
            DEMO SITE
          </div>
        </div>
        <Navbar />
        <main>
          <Hero />
          <MenuSection />
          <AboutSection />
        </main>
        <Footer />
        <ChatWidget />
      </div>
    </CartProvider>
  );
};

export default App;