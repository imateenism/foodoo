import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, UserRole, Restaurant, Order, CartItem, OrderStatus, MenuItem } from '../types';
import { MOCK_USER, RESTAURANTS, INITIAL_ORDERS } from '../services/mockData';

interface StoreState {
  user: User | null;
  restaurants: Restaurant[];
  orders: Order[];
  cart: CartItem[];
  currentRestaurantId: string | null;
  
  // Actions
  login: (role: UserRole) => void;
  logout: () => void;
  addToCart: (item: MenuItem, restaurantId: string) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  placeOrder: (paymentMethod: 'COD' | 'UPI', address: string) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  toggleRestaurantStatus: (restaurantId: string) => void;
  toggleItemAvailability: (restaurantId: string, itemId: string) => void;
  assignRider: (orderId: string, riderId: string, riderName: string) => void;
}

const StoreContext = createContext<StoreState | undefined>(undefined);

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [restaurants, setRestaurants] = useState<Restaurant[]>(RESTAURANTS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [currentRestaurantId, setCurrentRestaurantId] = useState<string | null>(null);

  const login = (role: UserRole) => {
    setUser({ ...MOCK_USER, role });
  };

  const logout = () => {
    setUser(null);
    setCart([]);
    setCurrentRestaurantId(null);
  };

  const addToCart = (item: MenuItem, restaurantId: string) => {
    // If adding from a different restaurant, clear cart
    if (currentRestaurantId && currentRestaurantId !== restaurantId) {
      if (!window.confirm("Start a new basket? Adding items from a different place will clear your current cart.")) {
        return;
      }
      setCart([]);
    }
    
    setCurrentRestaurantId(restaurantId);
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === itemId);
      if (existing && existing.quantity > 1) {
        return prev.map(i => i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i);
      }
      return prev.filter(i => i.id !== itemId);
    });
  };

  const clearCart = () => {
    setCart([]);
    setCurrentRestaurantId(null);
  };

  const placeOrder = (paymentMethod: 'COD' | 'UPI', address: string) => {
    if (!user || cart.length === 0 || !currentRestaurantId) return;

    const rest = restaurants.find(r => r.id === currentRestaurantId);
    
    const newOrder: Order = {
      id: `ord_${Date.now()}`,
      customerId: user.id,
      customerName: user.name,
      restaurantId: currentRestaurantId,
      restaurantName: rest?.name || 'Unknown Shop',
      items: [...cart],
      totalAmount: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
      status: OrderStatus.PENDING,
      timestamp: Date.now(),
      address,
      paymentMethod
    };

    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    alert("Order Placed Successfully!");
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  const toggleRestaurantStatus = (restaurantId: string) => {
    setRestaurants(prev => prev.map(r => r.id === restaurantId ? { ...r, isOpen: !r.isOpen } : r));
  };

  const toggleItemAvailability = (restaurantId: string, itemId: string) => {
      setRestaurants(prev => prev.map(r => {
          if (r.id === restaurantId) {
              return {
                  ...r,
                  menu: r.menu.map(m => m.id === itemId ? {...m, available: !m.available} : m)
              }
          }
          return r;
      }))
  }

  const assignRider = (orderId: string, riderId: string, riderName: string) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, riderId, riderName } : o));
  };

  return (
    <StoreContext.Provider value={{
      user,
      restaurants,
      orders,
      cart,
      currentRestaurantId,
      login,
      logout,
      addToCart,
      removeFromCart,
      clearCart,
      placeOrder,
      updateOrderStatus,
      toggleRestaurantStatus,
      toggleItemAvailability,
      assignRider
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within StoreProvider");
  return context;
};