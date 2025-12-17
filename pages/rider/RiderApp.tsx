import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Navigation, Phone, CheckCircle, MapPin } from 'lucide-react';
import { OrderStatus } from '../../types';

export const RiderApp = () => {
    const { logout, orders, updateOrderStatus } = useStore();
    const [isOnline, setIsOnline] = useState(true);

    // Mock assigned orders
    const myTasks = orders.filter(o => [OrderStatus.READY_FOR_PICKUP, OrderStatus.OUT_FOR_DELIVERY].includes(o.status));

    return (
        <div className="min-h-screen bg-gray-100 pb-20 max-w-md mx-auto shadow-2xl overflow-hidden">
            {/* Header */}
            <div className={`p-4 text-white transition-colors ${isOnline ? 'bg-blue-600' : 'bg-gray-600'}`}>
                <div className="flex justify-between items-center mb-4">
                    <div>
                        <h1 className="font-bold text-lg">Hello, Vikram</h1>
                        <p className="text-xs opacity-80">ID: RID-2024-05</p>
                    </div>
                    <div className="flex flex-col items-end">
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" checked={isOnline} onChange={() => setIsOnline(!isOnline)} />
                            <div className="w-11 h-6 bg-gray-400 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-400"></div>
                        </label>
                        <span className="text-xs font-bold mt-1">{isOnline ? 'ONLINE' : 'OFFLINE'}</span>
                    </div>
                </div>
                
                {isOnline && (
                    <div className="flex gap-4 mt-2 bg-blue-700/50 p-3 rounded-lg backdrop-blur-sm">
                        <div className="flex-1 text-center border-r border-blue-500/50">
                            <div className="text-xl font-bold">₹450</div>
                            <div className="text-xs opacity-70">Earnings</div>
                        </div>
                        <div className="flex-1 text-center">
                            <div className="text-xl font-bold">8</div>
                            <div className="text-xs opacity-70">Trips</div>
                        </div>
                    </div>
                )}
            </div>

            {/* Task List */}
            <div className="p-4 space-y-4">
                {!isOnline ? (
                    <div className="text-center py-20 text-gray-500">
                        <div className="bg-gray-200 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Navigation size={24} className="opacity-50" />
                        </div>
                        You are offline. <br/> Go online to receive orders.
                    </div>
                ) : myTasks.length === 0 ? (
                    <div className="text-center py-20 text-gray-500 animate-pulse">
                        Searching for nearby orders...
                    </div>
                ) : (
                    myTasks.map(task => (
                        <div key={task.id} className="bg-white rounded-xl shadow-lg border-l-4 border-blue-500 overflow-hidden">
                            <div className="p-4 border-b border-gray-100">
                                <div className="flex justify-between mb-2">
                                    <span className="font-bold text-gray-800">Order #{task.id.slice(-4)}</span>
                                    <span className="text-xs font-bold bg-gray-100 px-2 py-1 rounded text-gray-600">{task.paymentMethod}</span>
                                </div>
                                <div className="flex items-start gap-3 mb-3">
                                    <div className="flex flex-col items-center gap-1 mt-1">
                                        <div className="w-2 h-2 bg-gray-400 rounded-full" />
                                        <div className="w-0.5 h-6 bg-gray-200" />
                                        <div className="w-2 h-2 bg-blue-600 rounded-full" />
                                    </div>
                                    <div className="flex-1 space-y-3">
                                        <div>
                                            <div className="text-xs text-gray-400 uppercase font-bold">Pick Up</div>
                                            <div className="font-medium text-gray-800">{task.restaurantName}</div>
                                            <div className="text-xs text-gray-500">Main Market Area</div>
                                        </div>
                                        <div>
                                            <div className="text-xs text-gray-400 uppercase font-bold">Deliver To</div>
                                            <div className="font-medium text-gray-800">{task.customerName}</div>
                                            <div className="text-xs text-gray-500">{task.address}</div>
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <button className="p-2 bg-green-100 text-green-700 rounded-full"><Phone size={16} /></button>
                                        <button className="p-2 bg-blue-100 text-blue-700 rounded-full"><Navigation size={16} /></button>
                                    </div>
                                </div>
                            </div>
                            <div className="p-3 bg-gray-50 flex gap-2">
                                {task.status === OrderStatus.READY_FOR_PICKUP ? (
                                    <button 
                                        onClick={() => updateOrderStatus(task.id, OrderStatus.OUT_FOR_DELIVERY)}
                                        className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg shadow active:bg-blue-700"
                                    >
                                        Swipe to Pick Up
                                    </button>
                                ) : (
                                    <button 
                                        onClick={() => updateOrderStatus(task.id, OrderStatus.DELIVERED)}
                                        className="w-full bg-green-600 text-white font-bold py-3 rounded-lg shadow active:bg-green-700 flex items-center justify-center gap-2"
                                    >
                                        <CheckCircle size={18} /> Mark Delivered
                                    </button>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>

            <button onClick={logout} className="fixed bottom-4 right-4 bg-gray-800 text-white px-4 py-2 rounded-full shadow-lg text-sm z-50">
                Log Out
            </button>
        </div>
    );
};
