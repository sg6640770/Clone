'use client';

import { Filter, Eye, Plus, FileText, Briefcase } from 'lucide-react';

export default function JobsSection() {
  const jobData = {
    title: 'Paper Sales Executive',
    location: 'San Francisco',
    contact: 'Michael Scott',
    owner: 'Mukesh Rajak',
    status: 'Open',
    candidatesInPipeline: 1,
    placed: 0
  };

  return (
    <div className="space-y-6">
      {/* Filter and Action Buttons */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Filter size={16} className="text-gray-400" />
            <span className="text-gray-700">Filter Jobs</span>
            <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-xs font-medium">4</span>
          </button>
          
          <button className="text-blue-600 hover:text-blue-700 font-medium">
            View All Jobs
          </button>
          
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
            <Eye size={16} />
            <span>View Assigned Candidates</span>
          </button>
          
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2">
            <Plus size={16} />
            <span>Add Job</span>
          </button>
        </div>
      </div>
      
      {/* Job Card */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Briefcase className="w-6 h-6 text-orange-600" />
            </div>
            
            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {jobData.title}
                  </h3>
                  <p className="text-gray-600">({jobData.location})</p>
                </div>
                
                <div className="flex items-center space-x-6">
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Contact</p>
                    <p className="text-blue-600 font-medium cursor-pointer hover:underline">
                      {jobData.contact}
                    </p>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Owner</p>
                    <p className="text-gray-900 font-medium">{jobData.owner}</p>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <select className="bg-green-100 text-green-800 px-3 py-1 rounded-lg text-sm font-medium border-none appearance-none cursor-pointer">
                      <option>{jobData.status}</option>
                    </select>
                    <button className="text-gray-400 hover:text-gray-600">
                      <FileText size={16} />
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-8">
                <div className="flex items-center space-x-2">
                  <span className="text-gray-600">Candidates In Pipeline</span>
                  <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-sm font-medium">
                    {jobData.candidatesInPipeline}
                  </span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <span className="text-gray-600">Placed</span>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm font-medium">
                    {jobData.placed}
                  </span>
                </div>
                
                <button className="text-blue-600 hover:text-blue-700 font-medium">
                  View Candidate Pipeline
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Empty State */}
      <div className="text-center py-8">
        <p className="text-gray-500 flex items-center justify-center space-x-1">
          <span>That's all the jobs</span>
          <span className="text-orange-500">😊</span>
        </p>
      </div>
    </div>
  );
}