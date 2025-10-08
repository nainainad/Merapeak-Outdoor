import React from 'react';
import Sidebar from '../components/common/Sidebar';
import Header from '../components/common/Header';
import OrderList from '../components/OrderList';
import { DashboardProvider } from '../components/dashboard/DashboardContext';

const OrdersPage: React.FC = () => {
  return (
    <DashboardProvider>
      <div className="flex h-screen bg-gray-100">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />
          <main className="flex-1 overflow-y-auto">
            <OrderList />
          </main>
        </div>
      </div>
    </DashboardProvider>
  );
};

export default OrdersPage;
