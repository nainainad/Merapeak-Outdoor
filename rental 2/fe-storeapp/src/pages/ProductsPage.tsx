import React from 'react';
import Sidebar from '../components/common/Sidebar';
import Header from '../components/common/Header';
import Products from '../components/Products';
import { DashboardProvider } from '../components/dashboard/DashboardContext';

const ProductsPage: React.FC = () => {
  return (
    <DashboardProvider>
      <div className="flex h-screen bg-gray-100">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />
          <main className="flex-1 overflow-y-auto">
            <Products />
          </main>
        </div>
      </div>
    </DashboardProvider>
  );
};

export default ProductsPage;
