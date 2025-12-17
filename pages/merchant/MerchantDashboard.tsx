import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { OrderStatus, Order, MenuItem } from '../../types';
import { Power, CheckCircle, Clock, XCircle, Phone, IndianRupee, Menu } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export const MerchantDashboard = () => {
  const { orders, updateOrderStatus, restaurants, toggleRestaurantStatus, toggleItemAvailability, user, logout } = useStore();
  const [activeTab, setActiveTab] = useState<'ORDERS' | 'MENU' | 'STATS'>('ORDERS');

  // Simulate logged in merchant being the first restaurant
  const myRestaurant = restaurants[0]; 
  const myOrders = orders.filter(o => o.restaurantId === myRestaurant.id);
  
  const pendingOrders = myOrders.filter(o => o.status === OrderStatus.PENDING);
  const activeOrders = myOrders.filter(o => [OrderStatus.ACCEPTED, OrderStatus.PREPARING, OrderStatus.READY_FOR_PICKUP].includes(o.status));
  const pastOrders = myOrders.filter(o => [OrderStatus.DELIVERED, OrderStatus.CANCELLED].includes(o.status));

  // Stats data
  const data = [
    { name: 'Mon', sales: 4000 },
    { name: 'Tue', sales: 3000 },
    { name: 'Wed', sales: 2000 },
    { name: 'Thu', sales: 2780 },
    { name: 'Fri', sales: 1890 },
    { name: 'Sat', sales: 6390 },
    { name: 'Sun', sales: 3490 },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row">
      {/* Sidebar */}
      <div className="bg-teal-800 text-white md:w-64 p-4 flex flex-col">
        <div className="mb-8 p-4 bg-teal-900 rounded-lg">
          <h2 className="font-bold text-xl">{myRestaurant.name}</h2>
          <p className="text-teal-300 text-sm mt-1">{user?.name}</p>
          <div className="mt-4 flex items-center justify-between">
            <span className="text-sm">Store Status</span>
            <button 
                onClick={() => toggleRestaurantStatus(myRestaurant.id)}
                className={`w-12 h-6 rounded-full p-1 transition-colors ${myRestaurant.isOpen ? 'bg-green-500' : 'bg-gray-500'}`}
            >
                <div className={`w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform ${myRestaurant.isOpen ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
            <button 
                onClick={() => setActiveTab('ORDERS')} 
                className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 ${activeTab === 'ORDERS' ? 'bg-teal-700' : 'hover:bg-teal-700/50'}`}
            >
                <Clock size={20} /> Live Orders
                {pendingOrders.length > 0 && <span className="ml-auto bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">{pendingOrders.length}</span>}
            </button>
            <button 
                onClick={() => setActiveTab('MENU')} 
                className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 ${activeTab === 'MENU' ? 'bg-teal-700' : 'hover:bg-teal-700/50'}`}
            >
                <Menu size={20} /> Menu Mgmt
            </button>
            <button 
                onClick={() => setActiveTab('STATS')} 
                className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 ${activeTab === 'STATS' ? 'bg-teal-700' : 'hover:bg-teal-700/50'}`}
            >
                <IndianRupee size={20} /> Earnings
            </button>
        </nav>

        <button onClick={logout} className="mt-auto px-4 py-3 text-left hover:bg-teal-700 rounded-lg flex items-center gap-3 text-teal-200">
            <Power size={20} /> Logout
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 md:p-8 overflow-y-auto">
        {activeTab === 'ORDERS' && (
            <div className="max-w-4xl mx-auto space-y-8">
                {/* Pending */}
                <section>
                    <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                        Pending Actions <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded text-sm">{pendingOrders.length}</span>
                    </h2>
                    <div className="grid gap-4">
                        {pendingOrders.map(order => (
                            <OrderCard 
                                key={order.id} 
                                order={order} 
                                onAccept={() => updateOrderStatus(order.id, OrderStatus.ACCEPTED)}
                                onReject={() => updateOrderStatus(order.id, OrderStatus.CANCELLED)}
                            />
                        ))}
                        {pendingOrders.length === 0 && <div className="text-gray-400 italic">No new orders waiting.</div>}
                    </div>
                </section>

                {/* Active */}
                <section>
                    <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                        In Progress <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm">{activeOrders.length}</span>
                    </h2>
                    <div className="grid gap-4">
                        {activeOrders.map(order => (
                            <OrderCard 
                                key={order.id} 
                                order={order} 
                                isProcessing
                                onReady={() => updateOrderStatus(order.id, OrderStatus.READY_FOR_PICKUP)}
                            />
                        ))}
                    </div>
                </section>
            </div>
        )}

        {activeTab === 'MENU' && (
            <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Menu Management</h2>
                <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
                    {myRestaurant.menu.map(item => (
                        <div key={item.id} className="p-4 border-b last:border-0 flex items-center justify-between">
                             <div className="flex items-center gap-4">
                                <img src={item.image} className="w-16 h-16 rounded object-cover bg-gray-100" />
                                <div>
                                    <h3 className="font-bold text-gray-900">{item.name}</h3>
                                    <p className="text-gray-500 text-sm">₹{item.price}</p>
                                </div>
                             </div>
                             <div className="flex items-center gap-4">
                                 <span className={`text-sm font-medium ${item.available ? 'text-green-600' : 'text-red-500'}`}>
                                     {item.available ? 'In Stock' : 'Sold Out'}
                                 </span>
                                 <button 
                                     onClick={() => toggleItemAvailability(myRestaurant.id, item.id)}
                                     className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${item.available ? 'bg-green-600' : 'bg-gray-300'}`}
                                 >
                                     <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition transition-transform ${item.available ? 'translate-x-6' : 'translate-x-1'}`} />
                                 </button>
                             </div>
                        </div>
                    ))}
                </div>
            </div>
        )}

        {activeTab === 'STATS' && (
             <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Weekly Earnings</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                     <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                         <div className="text-gray-500 text-sm">Today's Sales</div>
                         <div className="text-3xl font-bold text-teal-700">₹4,200</div>
                     </div>
                     <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                         <div className="text-gray-500 text-sm">Orders</div>
                         <div className="text-3xl font-bold text-gray-800">12</div>
                     </div>
                     <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                         <div className="text-gray-500 text-sm">Pending Payout</div>
                         <div className="text-3xl font-bold text-orange-600">₹12,450</div>
                     </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-80">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} />
                            <YAxis axisLine={false} tickLine={false} prefix="₹" />
                            <Tooltip />
                            <Area type="monotone" dataKey="sales" stroke="#0f766e" fill="#ccfbf1" strokeWidth={3} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
             </div>
        )}
      </div>
    </div>
  );
};

// Helper Component for Orders
interface OrderCardProps {
    order: Order;
    onAccept?: () => void;
    onReject?: () => void;
    onReady?: () => void;
    isProcessing?: boolean;
}

const OrderCard: React.FC<OrderCardProps> = ({ order, onAccept, onReject, onReady, isProcessing }) => (
    <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
        <div className="flex justify-between items-start mb-4">
            <div>
                <div className="font-bold text-lg text-gray-900">Order #{order.id.slice(-4)}</div>
                <div className="text-sm text-gray-500 flex items-center gap-1">
                    {order.paymentMethod === 'COD' ? <span className="text-orange-600 font-bold bg-orange-50 px-1 rounded">COD</span> : <span className="text-green-600 font-bold bg-green-50 px-1 rounded">UPI</span>} 
                     • {new Date(order.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                </div>
            </div>
            <div className="text-right">
                <div className="font-bold text-xl">₹{order.totalAmount}</div>
                <div className="text-xs text-gray-400">{order.items.length} items</div>
            </div>
        </div>

        <div className="bg-gray-50 p-3 rounded-lg mb-4 text-sm space-y-1">
            {order.items.map(item => (
                <div key={item.id} className="flex justify-between">
                    <span>{item.quantity} x {item.name}</span>
                    <span className="text-gray-500">₹{item.price * item.quantity}</span>
                </div>
            ))}
        </div>

        <div className="flex items-center gap-2 mb-4">
             <div className="flex-1 bg-gray-50 p-2 rounded flex items-center gap-2 text-sm border border-gray-200">
                <div className="bg-gray-200 p-1.5 rounded-full"><Phone size={14} /></div>
                <div>
                    <div className="font-bold text-gray-700">{order.customerName}</div>
                    <div className="text-gray-500 text-xs truncate max-w-[150px]">{order.address}</div>
                </div>
             </div>
        </div>

        <div className="flex gap-3">
            {!isProcessing ? (
                <>
                    <button onClick={onReject} className="flex-1 border border-red-200 text-red-600 py-2.5 rounded-lg font-bold text-sm hover:bg-red-50">Reject</button>
                    <button onClick={onAccept} className="flex-1 bg-teal-600 text-white py-2.5 rounded-lg font-bold text-sm hover:bg-teal-700 shadow-md">Accept Order</button>
                </>
            ) : (
                <button 
                    onClick={onReady} 
                    disabled={order.status === OrderStatus.READY_FOR_PICKUP}
                    className={`flex-1 py-3 rounded-lg font-bold text-sm flex items-center justify-center gap-2 ${order.status === OrderStatus.READY_FOR_PICKUP ? 'bg-green-100 text-green-700' : 'bg-teal-600 text-white hover:bg-teal-700'}`}
                >
                    {order.status === OrderStatus.READY_FOR_PICKUP ? (
                        <> <CheckCircle size={18} /> Ready for Pickup </>
                    ) : (
                        "Mark Ready"
                    )}
                </button>
            )}
        </div>
    </div>
);