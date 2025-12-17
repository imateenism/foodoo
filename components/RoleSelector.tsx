import React from 'react';
import { useStore } from '../context/StoreContext';
import { UserRole } from '../types';
import { Users, Truck, Store, ShieldCheck } from 'lucide-react';

export const RoleSelector = () => {
  const { login } = useStore();

  const roles = [
    { id: UserRole.CUSTOMER, label: 'Customer App', icon: Users, color: 'bg-orange-500', desc: 'Order food & groceries' },
    { id: UserRole.MERCHANT, label: 'Merchant Panel', icon: Store, color: 'bg-teal-600', desc: 'Manage shop & orders' },
    { id: UserRole.RIDER, label: 'Rider App', icon: Truck, color: 'bg-blue-600', desc: 'Deliver orders' },
    { id: UserRole.ADMIN, label: 'Admin Dashboard', icon: ShieldCheck, color: 'bg-purple-600', desc: 'Manage town operations' },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">FooDoo</h1>
          <p className="text-gray-600">Hyperlocal Delivery System for Small Towns</p>
          <p className="text-sm text-gray-500 mt-2">Select a role to enter the portal</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {roles.map((role) => (
            <button
              key={role.id}
              onClick={() => login(role.id)}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all hover:-translate-y-1 text-left group"
            >
              <div className={`${role.color} w-14 h-14 rounded-full flex items-center justify-center mb-4 text-white shadow-md group-hover:scale-110 transition-transform`}>
                <role.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-800">{role.label}</h3>
              <p className="text-gray-500 text-sm mt-2">{role.desc}</p>
            </button>
          ))}
        </div>
        
        <div className="mt-12 text-center text-gray-400 text-xs">
          © {new Date().getFullYear()} FooDoo. All rights reserved. <br/> Developed by Mateen.
        </div>
      </div>
    </div>
  );
};