
import React from 'react';
import { 
  LayoutDashboard, 
  Network, 
  MapPin, 
  Users, 
  TableProperties, 
  FileSpreadsheet, 
  ShieldCheck,
  MessageCircle
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'org-structure', label: 'Group Structure', icon: Network },
    { id: 'branch-org', label: 'Branch Org Charts', icon: MapPin },
    { id: 'manpower', label: 'Manpower Standards', icon: Users },
    { id: 'salary-matrix', label: 'Salary Grades', icon: TableProperties },
    { id: 'hrms', label: 'HRMS Master', icon: FileSpreadsheet },
    { id: 'approvals', label: 'Approval Matrix', icon: ShieldCheck },
    { id: 'assistant', label: 'SRM AI Assistant', icon: MessageCircle },
  ];

  return (
    <div className="w-64 bg-slate-900 h-screen text-slate-300 flex flex-col fixed left-0 top-0 z-50">
      <div className="p-6 border-b border-slate-800">
        <h1 className="text-xl font-bold text-white tracking-tight">SRM Group</h1>
        <p className="text-xs text-slate-500 mt-1 uppercase tracking-widest font-semibold">Management Suite</p>
      </div>
      
      <nav className="flex-1 mt-6 px-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  activeTab === item.id 
                  ? 'bg-blue-600 text-white shadow-lg' 
                  : 'hover:bg-slate-800 hover:text-white'
                }`}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-6 border-t border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center font-bold text-white">
            MD
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Managing Director</p>
            <p className="text-xs text-slate-500">Global Admin</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
