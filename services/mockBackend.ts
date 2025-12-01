import { Order } from '../types';

// Simulating a database delay
const DELAY_MS = 800;

export const mockBackend = {
  async createOrder(order: Omit<Order, 'id' | 'createdAt' | 'status'>): Promise<Order> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newOrder: Order = {
          ...order,
          id: Math.random().toString(36).substr(2, 9),
          createdAt: new Date().toISOString(),
          status: 'pending',
        };

        // Persist to localStorage (simulating DB)
        const existingOrders = JSON.parse(localStorage.getItem('diamond_bakers_orders') || '[]');
        localStorage.setItem('diamond_bakers_orders', JSON.stringify([...existingOrders, newOrder]));

        resolve(newOrder);
      }, DELAY_MS);
    });
  },

  async getOrders(): Promise<Order[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const orders = JSON.parse(localStorage.getItem('diamond_bakers_orders') || '[]');
        resolve(orders);
      }, DELAY_MS);
    });
  }
};