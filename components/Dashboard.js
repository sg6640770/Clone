'use client';

import { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import CompanyDetails from './CompanyDetails';
import TabsNavigation from './TabsNavigation';
import JobsSection from './JobsSection';
import ActivitySidebar from './ActivitySidebar';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('Jobs');

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <div className="flex-1 flex overflow-hidden">
          <div className="flex-1 overflow-auto">
            <div className="p-6">
              <CompanyDetails />
              <TabsNavigation activeTab={activeTab} setActiveTab={setActiveTab} />
              
              {activeTab === 'Jobs' && <JobsSection />}
              {activeTab !== 'Jobs' && (
                <div className="mt-8 text-center text-gray-500 py-12">
                  {activeTab} content coming soon...
                </div>
              )}
            </div>
          </div>
          
          <ActivitySidebar />
        </div>
      </div>
    </div>
  );
}