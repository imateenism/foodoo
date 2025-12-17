import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { MapPin, Search, Star, ShoppingBag, Phone, Filter, Minus, Plus, Clock, ClipboardList, Bike, Store, ChevronRight, CheckCircle } from 'lucide-react';
import { MenuItem, Restaurant, OrderStatus } from '../../types';

export const CustomerHome = () => {
  const { restaurants, addToCart, removeFromCart, cart, placeOrder, logout, user, orders, currentRestaurantId } = useStore();
  const [view, setView] = useState<'LIST' | 'MENU' | 'CART' | 'ORDERS'>('LIST');
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  const [address, setAddress] = useState('Home - Ward No. 4, Near Temple');
  const [addedFeedback, setAddedFeedback] = useState<string | null>(null);

  // Filter orders for current user
  const myOrders = orders.filter(o => o.customerId === user?.id).sort((a, b) => b.timestamp - a.timestamp);

  const cartTotal = cart.reduce((sum, i) => sum + (i.price * i.quantity), 0);
  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  const handleRestaurantClick = (r: Restaurant) => {
    if (!r.isOpen) {
        alert("This shop is currently closed.");
        return;
    }
    setSelectedRestaurant(r);
    setView('MENU');
  };

  const handleBack = () => {
    setView('LIST');
    setSelectedRestaurant(null);
  };

  const handleAddToCartWithFeedback = (item: MenuItem) => {
      if (!selectedRestaurant) return;
      addToCart(item, selectedRestaurant.id);
      setAddedFeedback(item.id);
      setTimeout(() => setAddedFeedback(null), 1000);
  };

  const handleCallMerchant = () => {
      if (!selectedRestaurant) return;
      if (window.confirm(`Start a call with ${selectedRestaurant.name}?`)) {
          alert(`Simulating call to ${selectedRestaurant.name}... Ring Ring! 📞`);
      }
  };

  const getOrderStatusColor = (status: OrderStatus) => {
      switch(status) {
          case OrderStatus.DELIVERED: return 'text-green-600 bg-green-50';
          case OrderStatus.CANCELLED: return 'text-red-600 bg-red-50';
          default: return 'text-blue-600 bg-blue-50';
      }
  };

  const isActiveOrder = (status: OrderStatus) => {
      return [OrderStatus.ACCEPTED, OrderStatus.PREPARING, OrderStatus.READY_FOR_PICKUP, OrderStatus.OUT_FOR_DELIVERY].includes(status);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="bg-orange-600 text-white p-4 sticky top-0 z-50 shadow-md">
        <div className="flex justify-between items-center max-w-lg mx-auto">
          {view === 'LIST' ? (
             <div className="flex flex-col">
                <div className="flex items-center space-x-1 text-orange-100 text-xs font-medium uppercase tracking-wider">
                   <MapPin size={12} />
                   <span>Delivering to</span>
                </div>
                <div className="flex items-center font-bold text-sm truncate max-w-[200px]" onClick={() => {
                    const newAddr = prompt("Enter manual location (Landmark is best):", address);
                    if (newAddr) setAddress(newAddr);
                }}>
                    {address} <span className="ml-1 text-xs opacity-70">▼</span>
                </div>
             </div>
          ) : (
             <button onClick={handleBack} className="font-bold text-sm flex items-center gap-1"><ChevronRight className="rotate-180" size={16}/> Back</button>
          )}
          
          <div className="flex items-center gap-4">
             <button onClick={() => setView('ORDERS')} className="relative opacity-90 hover:opacity-100">
                <ClipboardList size={24} />
             </button>
             <button className="relative" onClick={() => setView('CART')}>
                <ShoppingBag size={24} />
                {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-white text-orange-600 rounded-full w-4 h-4 text-xs flex items-center justify-center font-bold">
                        {cartCount}
                    </span>
                )}
             </button>
             <button onClick={logout} className="text-xs bg-orange-700 px-2 py-1 rounded">Logout</button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-lg mx-auto p-4">
        
        {view === 'LIST' && (
          <>
            {/* Search */}
            <div className="relative mb-6">
                <input 
                    type="text" 
                    placeholder="Search for 'samosa' or 'medicine'..." 
                    className="w-full pl-10 pr-4 py-3 rounded-xl shadow-sm border-none bg-white text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-orange-500 outline-none"
                />
                <Search className="absolute left-3 top-3.5 text-gray-400" size={20} />
            </div>

            {/* Quick Filters */}
            <div className="flex gap-3 overflow-x-auto no-scrollbar mb-6 pb-2">
                {['Food', 'Grocery', 'Medicine', 'Vegetables'].map(cat => (
                    <button key={cat} className="px-4 py-2 bg-white rounded-full text-sm font-medium text-gray-600 shadow-sm whitespace-nowrap border border-gray-100">
                        {cat}
                    </button>
                ))}
            </div>

            <h2 className="font-bold text-gray-800 mb-4 text-lg">Nearby Shops</h2>
            <div className="space-y-4">
              {restaurants.map(r => (
                <div key={r.id} onClick={() => handleRestaurantClick(r)} className={`bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 active:scale-95 transition-transform ${!r.isOpen ? 'opacity-60 grayscale' : ''}`}>
                  <div className="h-40 bg-gray-200 relative">
                     <img src={r.image} alt={r.name} className="w-full h-full object-cover" />
                     {!r.isOpen && (
                         <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                             <span className="bg-white text-black px-3 py-1 text-xs font-bold rounded uppercase">Closed</span>
                         </div>
                     )}
                     <div className="absolute bottom-2 right-2 bg-white px-2 py-1 rounded-lg text-xs font-bold shadow flex items-center gap-1">
                         <Star size={10} className="fill-yellow-400 text-yellow-400" /> {r.rating}
                     </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg text-gray-800">{r.name}</h3>
                    <p className="text-gray-500 text-sm">{r.category} • {r.area}</p>
                    <div className="mt-3 flex items-center gap-2 text-xs text-green-600 bg-green-50 w-fit px-2 py-1 rounded">
                        <Filter size={12} /> Free delivery above ₹200
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {view === 'MENU' && selectedRestaurant && (
            <div>
                <div className="bg-white p-4 rounded-xl shadow-sm mb-4 border border-gray-100">
                    <h1 className="text-2xl font-bold text-gray-900">{selectedRestaurant.name}</h1>
                    <p className="text-gray-500 text-sm mb-2">{selectedRestaurant.area}</p>
                    
                    {/* ETA Display */}
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-4 bg-gray-50 p-2 rounded-lg w-fit">
                        <Clock size={16} className="text-orange-500"/> 
                        <span>Delivery in <strong>25-35 mins</strong></span>
                    </div>

                    <div className="flex gap-2">
                        <button 
                            onClick={handleCallMerchant}
                            className="flex-1 bg-green-600 text-white py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2 active:bg-green-700 shadow-sm"
                        >
                            <Phone size={16} /> Call Shop
                        </button>
                    </div>
                </div>

                <div className="space-y-4 pb-20">
                    {selectedRestaurant.menu.map(item => (
                        <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-4">
                            <div className="flex-1">
                                <div className={`w-4 h-4 border flex items-center justify-center mb-1 ${item.isVeg ? 'border-green-600' : 'border-red-600'}`}>
                                    <div className={`w-2 h-2 rounded-full ${item.isVeg ? 'bg-green-600' : 'bg-red-600'}`} />
                                </div>
                                <h3 className="font-bold text-gray-800">{item.name}</h3>
                                <p className="text-xs text-gray-500 mt-1 line-clamp-2">{item.description}</p>
                                <div className="mt-2 font-bold text-gray-900">₹{item.price}</div>
                            </div>
                            <div className="w-28 flex flex-col items-center">
                                <div className="w-24 h-24 bg-gray-100 rounded-lg mb-[-20px] overflow-hidden">
                                    <img src={item.image} className="w-full h-full object-cover" />
                                </div>
                                {item.available ? (
                                    addedFeedback === item.id ? (
                                        <button 
                                            className="relative bg-green-700 text-white border border-green-700 shadow font-bold px-6 py-2 rounded-lg text-sm uppercase transform scale-105 transition-all mt-2"
                                        >
                                            Added!
                                        </button>
                                    ) : (
                                        <button 
                                            onClick={() => handleAddToCartWithFeedback(item)}
                                            className="relative bg-white text-green-600 border border-green-200 shadow font-bold px-6 py-2 rounded-lg text-sm uppercase hover:bg-green-50 mt-2 active:scale-95 transition-transform"
                                        >
                                            ADD
                                        </button>
                                    )
                                ) : (
                                    <div className="relative bg-gray-100 text-gray-400 font-bold px-4 py-2 rounded-lg text-sm uppercase text-center w-full mt-2">
                                        Sold Out
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        )}

        {view === 'CART' && (
            <div className="space-y-4">
                {cart.length === 0 ? (
                    <div className="text-center py-20 text-gray-400">
                        <ShoppingBag size={48} className="mx-auto mb-4 opacity-30" />
                        <p>Your cart is empty</p>
                        <button onClick={handleBack} className="mt-4 text-orange-600 font-bold">Start Shopping</button>
                    </div>
                ) : (
                    <>
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                            {cart.map(item => (
                                <div key={item.id} className="flex justify-between items-center py-3 border-b last:border-0 border-gray-100">
                                    <div className="flex items-center gap-2">
                                        <div className={`w-3 h-3 rounded-full ${item.isVeg ? 'bg-green-600' : 'bg-red-600'}`} />
                                        <div className="text-sm font-medium w-32 truncate">
                                            {item.name}
                                        </div>
                                    </div>
                                    
                                    {/* Quantity Adjuster */}
                                    <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1 border border-gray-200">
                                       <button 
                                           onClick={() => removeFromCart(item.id)} 
                                           className="w-6 h-6 rounded bg-white shadow-sm flex items-center justify-center text-gray-600 active:scale-90 transition-transform"
                                       >
                                           <Minus size={14}/>
                                       </button>
                                       <span className="font-bold text-sm w-4 text-center">{item.quantity}</span>
                                       <button 
                                           onClick={() => currentRestaurantId && addToCart(item, currentRestaurantId)} 
                                           className="w-6 h-6 rounded bg-green-100 shadow-sm flex items-center justify-center text-green-700 active:scale-90 transition-transform"
                                       >
                                           <Plus size={14}/>
                                       </button>
                                    </div>

                                    <div className="font-bold text-sm w-16 text-right">₹{item.price * item.quantity}</div>
                                </div>
                            ))}
                        </div>

                        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                            <h3 className="font-bold mb-3 text-sm uppercase text-gray-500">Bill Details</h3>
                            <div className="flex justify-between text-sm mb-2 text-gray-600">
                                <span>Item Total</span>
                                <span>₹{cartTotal}</span>
                            </div>
                            <div className="flex justify-between text-sm mb-2 text-gray-600">
                                <span>Delivery Fee</span>
                                <span>₹20</span>
                            </div>
                            <div className="flex justify-between font-bold text-lg mt-3 pt-3 border-t border-gray-100">
                                <span>To Pay</span>
                                <span>₹{cartTotal + 20}</span>
                            </div>
                        </div>

                        <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100 text-xs text-yellow-800">
                            <strong>Note:</strong> Cash on Delivery is recommended for faster processing in your area.
                        </div>

                        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 flex flex-col gap-3 max-w-lg mx-auto">
                           <button 
                                onClick={() => {
                                    placeOrder('COD', address);
                                    setView('ORDERS');
                                }}
                                className="w-full bg-green-600 text-white font-bold py-3.5 rounded-xl shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2"
                            >
                                Place Order (COD)
                            </button>
                            <button 
                                onClick={() => {
                                    placeOrder('UPI', address);
                                    setView('ORDERS');
                                }}
                                className="w-full bg-white text-gray-800 border border-gray-300 font-bold py-3.5 rounded-xl shadow-sm active:scale-95 transition-transform"
                            >
                                Pay via UPI
                            </button>
                        </div>
                    </>
                )}
            </div>
        )}

        {view === 'ORDERS' && (
            <div className="space-y-6">
                <h2 className="font-bold text-xl text-gray-800 px-1">My Orders</h2>
                
                {myOrders.length === 0 ? (
                    <div className="text-center py-20 text-gray-400">
                        <ClipboardList size={48} className="mx-auto mb-4 opacity-30" />
                        <p>No past orders found.</p>
                        <button onClick={() => setView('LIST')} className="mt-4 text-orange-600 font-bold">Start Ordering</button>
                    </div>
                ) : (
                    myOrders.map(order => (
                        <div key={order.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                            {/* Live Tracking Map for Active Orders */}
                            {isActiveOrder(order.status) && (
                                <div className="h-56 bg-blue-50 relative overflow-hidden border-b border-gray-100">
                                    {/* Mock Map UI */}
                                    <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(#444 1px, transparent 1px)', backgroundSize: '20px 20px'}}></div>
                                    
                                    {/* Roads (CSS Art) */}
                                    <div className="absolute top-1/2 left-0 right-0 h-3 bg-white border-y border-gray-300 transform -translate-y-1/2"></div>
                                    <div className="absolute top-0 bottom-0 left-1/3 w-3 bg-white border-x border-gray-300"></div>

                                    {/* Shop Marker */}
                                    <div className="absolute top-1/2 left-[15%] transform -translate-y-1/2 -translate-x-1/2 flex flex-col items-center z-10">
                                         <div className="bg-white p-1.5 rounded-full shadow-md border border-gray-200">
                                             <Store size={18} className="text-gray-700" />
                                         </div>
                                         <span className="text-[10px] font-bold mt-1 bg-white/80 px-1 rounded backdrop-blur-sm">Shop</span>
                                    </div>

                                    {/* Customer Marker */}
                                    <div className="absolute top-1/2 right-[15%] transform -translate-y-1/2 translate-x-1/2 flex flex-col items-center z-10">
                                         <div className="bg-white p-1.5 rounded-full shadow-md border border-gray-200">
                                             <MapPin size={18} className="text-orange-600" />
                                         </div>
                                         <span className="text-[10px] font-bold mt-1 bg-white/80 px-1 rounded backdrop-blur-sm">You</span>
                                    </div>

                                    {/* Rider Marker (Moving) */}
                                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
                                        <div className="relative">
                                             <div className="bg-blue-600 p-2 rounded-full shadow-lg text-white animate-pulse ring-4 ring-blue-600/20">
                                                <Bike size={20} />
                                             </div>
                                        </div>
                                        <div className="mt-2 bg-black/80 text-white text-[10px] px-2 py-0.5 rounded-full shadow">
                                            {order.status === OrderStatus.OUT_FOR_DELIVERY ? 'Arriving in 5 mins' : 'Rider at Shop'}
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="p-4">
                                <div className="flex justify-between items-start mb-3">
                                    <div>
                                        <h3 className="font-bold text-gray-800 text-lg">{order.restaurantName}</h3>
                                        <p className="text-xs text-gray-500">{order.area || 'Main Market'}</p>
                                    </div>
                                    <div className={`text-xs font-bold px-2 py-1 rounded uppercase ${getOrderStatusColor(order.status)}`}>
                                        {order.status.replace(/_/g, ' ')}
                                    </div>
                                </div>
                                
                                <div className="text-sm text-gray-600 mb-3 bg-gray-50 p-3 rounded-lg">
                                    {order.items.map(item => (
                                        <div key={item.id} className="flex justify-between">
                                            <span>{item.quantity} x {item.name}</span>
                                        </div>
                                    ))}
                                    <div className="border-t border-gray-200 mt-2 pt-2 flex justify-between font-bold">
                                        <span>Total</span>
                                        <span>₹{order.totalAmount}</span>
                                    </div>
                                </div>

                                <div className="flex justify-between items-center text-xs text-gray-400">
                                    <span>{new Date(order.timestamp).toLocaleString()}</span>
                                    <span>Order ID: {order.id.slice(-6)}</span>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        )}
      </div>
    </div>
  );
};