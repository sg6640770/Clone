'use client';

export default function CompanyDetails() {
  const companyData = [
    { label: 'About Company', value: 'Not available' },
    { label: 'Website', value: 'recruitcrm.io' },
    { label: 'Company Industry', value: 'Business Supplies and Equipment' },
    { label: 'Company State', value: 'Not available' },
    { label: 'Company Postal Code', value: 'Not available' },
    { label: 'Monster Board Company', value: 'Not available' },
    { label: 'Company Full Address', value: '705 Parnassus Ave San Francisco' },
    { label: 'Company Locality', value: 'Not available' },
    { label: 'Company Country', value: 'Not available' },
    { label: 'LinkedIn Company', value: 'Not available' },
    { label: 'Indeed Opted Out', value: 'No' },
  ];

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-semibold text-gray-900">Companies</h1>
          <span className="text-gray-500">Page 1</span>
          <span className="text-gray-400">1D - 1</span>
          <button className="text-gray-400 hover:text-gray-600">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
        
        <button className="text-gray-400 hover:text-gray-600">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
      
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="grid grid-cols-2 gap-x-8 gap-y-4">
          {companyData.map((item, index) => (
            <div key={index} className="flex justify-between">
              <span className="text-gray-600 font-medium">{item.label}</span>
              <span className={`text-right ${item.value === 'Not available' ? 'text-blue-500' : 'text-gray-900'}`}>
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}