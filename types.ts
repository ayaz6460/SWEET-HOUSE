export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number; // Changed to number for calculations
  displayPrice: string; // Formatted string
  category: 'dry-fruit-sweets' | 'ghee-sweets' | 'milk-sweets' | 'bengali-sweets';
  image: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'completed';
  createdAt: string;
  customerName: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}