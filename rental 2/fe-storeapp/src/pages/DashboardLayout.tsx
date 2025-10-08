import React from 'react';
import Sidebar from '../components/common/Sidebar';
import Header from '../components/common/Header';
import DashboardHome from './DashboardHome';
import { DashboardProvider } from '../components/dashboard/DashboardContext';

const DashboardLayout: React.FC = () => {
  return (
    <DashboardProvider>
      <div className="flex h-screen bg-gray-100">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />
          <main className="flex-1 overflow-y-auto">
            <DashboardHome />
          </main>
        </div>
      </div>
    </DashboardProvider>
  );
};

export default DashboardLayout;
