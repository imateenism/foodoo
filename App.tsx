import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { RoleSelector } from './components/RoleSelector';
import { CustomerHome } from './pages/customer/CustomerHome';
import { MerchantDashboard } from './pages/merchant/MerchantDashboard';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { RiderApp } from './pages/rider/RiderApp';
import { UserRole } from './types';

const Main = () => {
  const { user } = useStore();

  if (!user) {
    return <RoleSelector />;
  }

  switch (user.role) {
    case UserRole.CUSTOMER:
      return <CustomerHome />;
    case UserRole.MERCHANT:
      return <MerchantDashboard />;
    case UserRole.ADMIN:
      return <AdminDashboard />;
    case UserRole.RIDER:
      return <RiderApp />;
    default:
      return <RoleSelector />;
  }
};

const App = () => {
  return (
    <StoreProvider>
      <Main />
    </StoreProvider>
  );
};

export default App;
