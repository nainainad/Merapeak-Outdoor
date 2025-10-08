import React from 'react';
import Sidebar from '../components/common/Sidebar';
import Header from '../components/common/Header';
import TermsConditions from '../components/TermsConditions';
import { DashboardProvider } from '../components/dashboard/DashboardContext';

const TermsPage: React.FC = () => {
  return (
    <DashboardProvider>
      <div className="flex h-screen bg-gray-100">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />
          <main className="flex-1 overflow-y-auto">
            <TermsConditions />
          </main>
        </div>
      </div>
    </DashboardProvider>
  );
};

export default TermsPage;
