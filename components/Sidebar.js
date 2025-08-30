'use client';

import { 
  Users, 
  Calendar, 
  Mail, 
  Briefcase, 
  FileText, 
  DollarSign, 
  Clock, 
  Settings,
  BarChart3
} from 'lucide-react';

const navigationItems = [
  { icon: Users, active: false },
  { icon: Briefcase, active: true },
  { icon: Calendar, active: false },
  { icon: Mail, active: false },
  { icon: FileText, active: false },
  { icon: DollarSign, active: false },
  { icon: BarChart3, active: false },
  { icon: Clock, active: false },
  { icon: Settings, active: false },
];

export default function Sidebar() {
  return (
    <div className="w-16 bg-blue-800 flex flex-col items-center py-4 space-y-4">
      {/* Logo */}
      <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
        <div className="w-6 h-6 bg-white rounded-sm"></div>
      </div>
      
      {/* Navigation Items */}
      <div className="flex flex-col space-y-3">
        {navigationItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <button
              key={index}
              className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                item.active 
                  ? 'bg-blue-600 text-white' 
                  : 'text-blue-200 hover:bg-blue-700 hover:text-white'
              }`}
            >
              <Icon size={20} />
            </button>
          );
        })}
      </div>
    </div>
  );
}