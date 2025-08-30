'use client';

const tabs = [
  'Jobs',
  'Hotlists', 
  'Related Deals',
  'Related Emails',
  'Candidate(s) Pitched',
  'Candidates Employed'
];

export default function TabsNavigation({ activeTab, setActiveTab }) {
  return (
    <div className="border-b border-gray-200 mb-6">
      <nav className="flex space-x-8">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
              activeTab === tab
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            {tab}
            {tab === 'Jobs' && <span className="ml-2 text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">4</span>}
            
          </button>
        ))}
      </nav>
    </div>
  );
}