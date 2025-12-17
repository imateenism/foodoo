import { Restaurant, Order, OrderStatus, UserRole, User } from '../types';

export const MOCK_USER: User = {
  id: 'u1',
  name: 'Rahul Kumar',
  role: UserRole.CUSTOMER,
  phone: '+91 98765 43210'
};

export const RESTAURANTS: Restaurant[] = [
  {
    id: 'r1',
    name: 'Sharma Ji Ka Dhaba',
    rating: 4.5,
    area: 'Main Market',
    image: 'https://picsum.photos/400/300?random=1',
    category: 'North Indian',
    isOpen: true,
    menu: [
      { id: 'm1', name: 'Dal Makhani', price: 120, description: 'Rich creamy dal', image: 'https://picsum.photos/100/100?random=10', isVeg: true, available: true },
      { id: 'm2', name: 'Butter Naan', price: 30, description: 'Soft tandoori bread', image: 'https://picsum.photos/100/100?random=11', isVeg: true, available: true },
      { id: 'm3', name: 'Kadhai Paneer', price: 180, description: 'Spicy cottage cheese', image: 'https://picsum.photos/100/100?random=12', isVeg: true, available: true },
    ]
  },
  {
    id: 'r2',
    name: 'Verma Bakery',
    rating: 4.2,
    area: 'Railway Station Road',
    image: 'https://picsum.photos/400/300?random=2',
    category: 'Bakery',
    isOpen: true,
    menu: [
      { id: 'm4', name: 'Pineapple Pastry', price: 40, description: 'Fresh cream cake', image: 'https://picsum.photos/100/100?random=13', isVeg: true, available: true },
      { id: 'm5', name: 'Aloo Patties', price: 20, description: 'Crispy puff', image: 'https://picsum.photos/100/100?random=14', isVeg: true, available: true },
    ]
  },
  {
    id: 'r3',
    name: 'City Medical Store',
    rating: 4.8,
    area: 'Hospital Chowk',
    image: 'https://picsum.photos/400/300?random=3',
    category: 'Medicine',
    isOpen: false, // Closed demo
    menu: [
      { id: 'm6', name: 'Paracetamol Strip', price: 30, description: 'Fever reducer', image: 'https://picsum.photos/100/100?random=15', isVeg: true, available: true },
    ]
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord_1234',
    customerId: 'u2',
    customerName: 'Amit Singh',
    restaurantId: 'r1',
    restaurantName: 'Sharma Ji Ka Dhaba',
    items: [{ id: 'm1', name: 'Dal Makhani', price: 120, description: '', image: '', isVeg: true, available: true, quantity: 1 }],
    totalAmount: 120,
    status: OrderStatus.PREPARING,
    timestamp: Date.now() - 1000 * 60 * 15,
    address: 'Near Water Tank, Ward No. 5',
    paymentMethod: 'COD',
    riderId: 'rider1',
    riderName: 'Vikram Rider'
  },
  {
    id: 'ord_1235',
    customerId: 'u3',
    customerName: 'Priya Sharma',
    restaurantId: 'r1',
    restaurantName: 'Sharma Ji Ka Dhaba',
    items: [{ id: 'm2', name: 'Butter Naan', price: 30, description: '', image: '', isVeg: true, available: true, quantity: 4 }],
    totalAmount: 120,
    status: OrderStatus.PENDING,
    timestamp: Date.now() - 1000 * 60 * 2,
    address: 'Behind Old Temple',
    paymentMethod: 'UPI'
  }
];
