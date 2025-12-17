import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Users, Store, TrendingUp, AlertTriangle, Bike, X, ChevronDown, CheckCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Order, OrderStatus } from '../../types';

// Mock Riders for assignment
const MOCK_RIDERS = [
    { id: 'rid_1', name: 'Vikram Singh', status: 'Active' },
    { id: 'rid_2', name: 'Rahul Verma', status: 'Active' },
    { id: 'rid_3', name: 'Amit Kumar', status: 'Busy' },
    { id: 'rid_4', name: 'Suresh Yadav', status: 'Active' },
];

export const AdminDashboard = () => {
    const { logout, restaurants, orders, assignRider } = useStore();
    const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'OPERATIONS'>('OVERVIEW');
    const [reassignModalOpen, setReassignModalOpen] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

    const activeOrders = orders.filter(o => ![OrderStatus.DELIVERED, OrderStatus.CANCELLED].includes(o.status));

    const stats = [
        { label: "Active Merchants", val: restaurants.length, icon: Store, color: "bg-blue-500" },
        { label: "Active Riders", val: MOCK_RIDERS.length, icon: Users, color: "bg-orange-500" },
        { label: "Today's Orders", val: orders.length, icon: TrendingUp, color: "bg-green-500" },
        { label: "Live Orders", val: activeOrders.length, icon: AlertTriangle, color: "bg-red-500" },
    ];

    const chartData = [
        { name: 'Ward 1', orders: 40 },
        { name: 'Ward 2', orders: 30 },
        { name: 'Ward 3', orders: 20 },
        { name: 'Ward 4', orders: 27 },
        { name: 'Ward 5', orders: 18 },
    ];

    const openReassignModal = (order: Order) => {
        setSelectedOrder(order);
        setReassignModalOpen(true);
    };

    const handleReassignRider = (riderId: string, riderName: string) => {
        if (selectedOrder) {
            if (window.confirm(`Are you sure you want to reassign Order #${selectedOrder.id.slice(-4)} to ${riderName}?`)) {
                assignRider(selectedOrder.id, riderId, riderName);
                setReassignModalOpen(false);
                setSelectedOrder(null);
            }
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <header className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center sticky top-0 z-10 shadow-sm">
                <div className="flex items-center gap-8">
                    <div>
                        <h1 className="text-xl font-bold text-gray-800">Admin Control Center</h1>
                        <p className="text-xs text-gray-400">Town: Rampur (District HQ)</p>
                    </div>
                    <nav className="flex gap-4">
                         <button 
                            onClick={() => setActiveTab('OVERVIEW')}
                            className={`text-sm font-medium px-3 py-1.5 rounded-md transition-colors ${activeTab === 'OVERVIEW' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'}`}
                         >
                            Overview
                         </button>
                         <button 
                            onClick={() => setActiveTab('OPERATIONS')}
                            className={`text-sm font-medium px-3 py-1.5 rounded-md transition-colors ${activeTab === 'OPERATIONS' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'}`}
                         >
                            Live Operations
                         </button>
                    </nav>
                </div>
                <div className="flex items-center gap-4">
                    <button onClick={logout} className="text-sm bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900">Logout</button>
                </div>
            </header>

            <main className="p-8 max-w-7xl mx-auto w-full flex-1">
                {/* Key Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {stats.map((s, i) => (
                        <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                            <div>
                                <p className="text-gray-500 text-sm font-medium">{s.label}</p>
                                <h3 className="text-3xl font-bold text-gray-800 mt-1">{s.val}</h3>
                            </div>
                            <div className={`${s.color} p-3 rounded-lg text-white shadow-md`}>
                                <s.icon size={24} />
                            </div>
                        </div>
                    ))}
                </div>

                {activeTab === 'OVERVIEW' && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Main Chart */}
                        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <h3 className="font-bold text-gray-800 mb-6">Orders by Locality (Ward)</h3>
                            <div className="h-72">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={chartData}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                        <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                        <YAxis axisLine={false} tickLine={false} />
                                        <Tooltip cursor={{fill: '#f3f4f6'}} />
                                        <Bar dataKey="orders" fill="#4f46e5" radius={[4, 4, 0, 0]} barSize={40} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Merchant List */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="font-bold text-gray-800">Merchants</h3>
                                <button className="text-indigo-600 text-sm font-bold">View All</button>
                            </div>
                            <div className="space-y-4 overflow-y-auto max-h-[300px] pr-2">
                                {restaurants.map(r => (
                                    <div key={r.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                        <div className={`w-2 h-2 rounded-full ${r.isOpen ? 'bg-green-500' : 'bg-red-500'}`} />
                                        <div className="flex-1">
                                            <div className="font-bold text-sm text-gray-900">{r.name}</div>
                                            <div className="text-xs text-gray-500">{r.area}</div>
                                        </div>
                                        <div className="text-xs font-bold bg-white border px-2 py-1 rounded">
                                            {r.rating} ★
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <button className="w-full mt-4 border border-dashed border-gray-300 py-3 rounded-lg text-gray-500 text-sm hover:bg-gray-50 transition-colors">
                                + Onboard New Merchant
                            </button>
                        </div>
                    </div>
                )}

                {activeTab === 'OPERATIONS' && (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                            <h3 className="font-bold text-lg text-gray-800">Live Orders Management</h3>
                            <div className="flex gap-2">
                                <span className="flex items-center gap-1 text-xs px-2 py-1 bg-green-50 text-green-700 rounded-full font-bold">
                                    <span className="w-2 h-2 bg-green-500 rounded-full"></span> Live
                                </span>
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-gray-50 text-gray-500 text-xs uppercase font-medium">
                                    <tr>
                                        <th className="px-6 py-3">Order ID</th>
                                        <th className="px-6 py-3">Status</th>
                                        <th className="px-6 py-3">Restaurant</th>
                                        <th className="px-6 py-3">Customer</th>
                                        <th className="px-6 py-3">Assigned Rider</th>
                                        <th className="px-6 py-3">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {activeOrders.length === 0 ? (
                                        <tr>
                                            <td colSpan={6} className="px-6 py-8 text-center text-gray-400">
                                                No active orders at the moment.
                                            </td>
                                        </tr>
                                    ) : (
                                        activeOrders.map(order => (
                                            <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                                                <td className="px-6 py-4 font-bold text-gray-800">#{order.id.slice(-4)}</td>
                                                <td className="px-6 py-4">
                                                    <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                                                        order.status === 'PENDING' ? 'bg-yellow-100 text-yellow-700' :
                                                        order.status === 'ACCEPTED' ? 'bg-blue-100 text-blue-700' :
                                                        'bg-green-100 text-green-700'
                                                    }`}>
                                                        {order.status.replace(/_/g, ' ')}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-sm">{order.restaurantName}</td>
                                                <td className="px-6 py-4 text-sm">
                                                    <div>{order.customerName}</div>
                                                    <div className="text-xs text-gray-400 max-w-[150px] truncate">{order.address}</div>
                                                </td>
                                                <td className="px-6 py-4 text-sm">
                                                    {order.riderName ? (
                                                        <div className="flex items-center gap-2">
                                                            <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                                                                <Bike size={14} />
                                                            </div>
                                                            {order.riderName}
                                                        </div>
                                                    ) : (
                                                        <span className="text-gray-400 italic">Unassigned</span>
                                                    )}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <button 
                                                        onClick={() => openReassignModal(order)}
                                                        className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold px-3 py-2 rounded-lg border border-gray-300 transition-colors"
                                                    >
                                                        Reassign
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </main>

            {/* Reassign Rider Modal */}
            {reassignModalOpen && selectedOrder && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden">
                        <div className="bg-gray-800 text-white p-4 flex justify-between items-center">
                            <h3 className="font-bold">Reassign Rider</h3>
                            <button onClick={() => setReassignModalOpen(false)}><X size={20} /></button>
                        </div>
                        <div className="p-6">
                            <div className="mb-6 bg-blue-50 p-4 rounded-lg border border-blue-100">
                                <div className="text-sm text-gray-500 mb-1">Order #{selectedOrder.id.slice(-4)}</div>
                                <div className="font-bold text-gray-800">Current: {selectedOrder.riderName || 'None'}</div>
                            </div>
                            
                            <h4 className="font-bold text-sm text-gray-500 mb-3 uppercase tracking-wider">Available Riders</h4>
                            <div className="space-y-2">
                                {MOCK_RIDERS.map(rider => (
                                    <button
                                        key={rider.id}
                                        onClick={() => handleReassignRider(rider.id, rider.name)}
                                        className={`w-full p-3 rounded-lg border text-left flex justify-between items-center group hover:border-indigo-500 hover:bg-indigo-50 transition-all ${selectedOrder.riderId === rider.id ? 'border-green-500 bg-green-50' : 'border-gray-200'}`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="bg-gray-200 p-2 rounded-full group-hover:bg-white group-hover:shadow-sm">
                                                <Bike size={18} className="text-gray-600" />
                                            </div>
                                            <div>
                                                <div className="font-bold text-gray-800">{rider.name}</div>
                                                <div className="text-xs text-gray-500 flex items-center gap-1">
                                                    <span className={`w-1.5 h-1.5 rounded-full ${rider.status === 'Active' ? 'bg-green-500' : 'bg-yellow-500'}`}></span>
                                                    {rider.status}
                                                </div>
                                            </div>
                                        </div>
                                        {selectedOrder.riderId === rider.id && <CheckCircle size={18} className="text-green-600" />}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="bg-gray-50 p-4 text-xs text-center text-gray-400">
                            Clicking a rider will prompt for confirmation.
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};