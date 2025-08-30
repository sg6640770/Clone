'use client';

import { useState } from 'react';
import { Search, Filter } from 'lucide-react';

const activityTabs = [
  { name: 'All', count: 0 },
  { name: 'Notes & Calls', count: 0 },
  { name: 'Tasks', count: 0 },
  { name: 'Meetings', count: 0 },
  { name: 'Files', count: 0 }
];

export default function ActivitySidebar() {
  const [activeActivityTab, setActiveActivityTab] = useState('All');

  return (
    <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
      {/* Activity Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex">
          {activityTabs.map((tab) => (
            <button
              key={tab.name}
              onClick={() => setActiveActivityTab(tab.name)}
              className={`flex-1 py-3 px-2 text-sm font-medium border-b-2 transition-colors ${
                activeActivityTab === tab.name
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.name} ({tab.count})
            </button>
          ))}
        </nav>
      </div>
      
      {/* Search and Filter */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search in Note, Call Log, Task, Meeting"
              className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Filter size={16} className="text-gray-400" />
          </button>
        </div>
      </div>
      
      {/* Empty State */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
        <div className="w-32 h-32 mb-6">
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <defs>
              <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{stopColor: '#10b981', stopOpacity: 0.1}} />
                <stop offset="100%" style={{stopColor: '#10b981', stopOpacity: 0.3}} />
              </linearGradient>
            </defs>
            
            {/* Base container */}
            <rect x="60" y="80" width="80" height="60" rx="8" fill="url(#grad1)" stroke="#10b981" strokeWidth="2" />
            
            {/* Documents */}
            <rect x="70" y="60" width="60" height="8" rx="2" fill="#10b981" opacity="0.7" />
            <rect x="70" y="50" width="50" height="8" rx="2" fill="#10b981" opacity="0.5" />
            <rect x="70" y="40" width="40" height="8" rx="2" fill="#10b981" opacity="0.3" />
            
            {/* Checkmark */}
            <circle cx="150" cy="50" r="15" fill="#10b981" />
            <path d="M145 50 L149 54 L155 46" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          No activities associated with this record yet!
        </h3>
      </div>
    </div>
  );
}