import React, { useState } from 'react';
import { X, Minus, Plus, ShoppingBag, Loader2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartDrawer: React.FC = () => {
  const { 
    cart, 
    isCartOpen, 
    toggleCart, 
    updateQuantity, 
    removeFromCart, 
    cartTotal,
    checkout,
    isCheckingOut 
  } = useCart();
  
  const [customerName, setCustomerName] = useState('');

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) return;
    checkout(customerName);
  };

  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 z-[60] transition-opacity duration-300 ${
          isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={toggleCart}
      />

      {/* Drawer */}
      <div className={`fixed inset-y-0 right-0 w-full sm:w-[400px] bg-white shadow-2xl z-[70] transform transition-transform duration-300 ease-in-out flex flex-col ${
        isCartOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        
        {/* Header */}
        <div className="p-5 border-b border-bakery-100 flex justify-between items-center bg-bakery-50">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-accent-DEFAULT" />
            <h2 className="font-serif text-xl font-bold text-bakery-900">Your Cart</h2>
          </div>
          <button onClick={toggleCart} className="text-bakery-500 hover:text-bakery-900">
            <X size={24} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-bakery-400 space-y-4">
              <ShoppingBag size={48} className="opacity-20" />
              <p>Your cart is empty.</p>
              <button 
                onClick={toggleCart} 
                className="text-accent-DEFAULT font-bold hover:underline"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex gap-4 border-b border-bakery-50 pb-4">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-20 h-20 object-cover rounded-lg" 
                />
                <div className="flex-1">
                  <h3 className="font-bold text-bakery-900 text-sm mb-1">{item.name}</h3>
                  <p className="text-accent-DEFAULT font-bold text-sm mb-2">₹{(item.price * item.quantity).toFixed(2)}</p>
                  
                  <div className="flex items-center gap-3">
                    <div className="flex items-center border border-bakery-200 rounded-full">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1 hover:bg-bakery-100 rounded-l-full transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-xs font-bold w-6 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1 hover:bg-bakery-100 rounded-r-full transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-xs text-bakery-400 hover:text-red-500 underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer / Checkout */}
        {cart.length > 0 && (
          <div className="p-5 bg-bakery-50 border-t border-bakery-200">
            <div className="flex justify-between items-center mb-4">
              <span className="text-bakery-600">Subtotal</span>
              <span className="font-serif text-xl font-bold text-bakery-900">₹{cartTotal.toFixed(2)}</span>
            </div>
            
            <form onSubmit={handleCheckout} className="space-y-3">
              <input 
                type="text" 
                required
                placeholder="Your Name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-bakery-200 focus:outline-none focus:ring-2 focus:ring-accent-DEFAULT text-sm"
              />
              <button 
                type="submit"
                disabled={isCheckingOut}
                className="w-full bg-bakery-900 text-white py-4 rounded-xl font-bold uppercase tracking-wider hover:bg-bakery-800 transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2"
              >
                {isCheckingOut ? (
                  <>
                    <Loader2 size={18} className="animate-spin" /> Processing...
                  </>
                ) : (
                  'Place Order'
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;