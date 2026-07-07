/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  LayoutDashboard, 
  Map as MapIcon, 
  Building2, 
  Syringe, 
  FileText, 
  Plus, 
  Settings, 
  HelpCircle,
  ShieldAlert
} from 'lucide-react';

interface SidebarProps {
  currentView: string;
  onViewChange: (view: string) => void;
  onAddNewCase: () => void;
}

export default function Sidebar({ currentView, onViewChange, onAddNewCase }: SidebarProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'map', label: 'Map Analysis', icon: MapIcon },
    { id: 'provinces', label: 'Provincial Data', icon: Building2 },
    { id: 'pep', label: 'PEP Tracking', icon: Syringe },
    { id: 'reports', label: 'Reports', icon: FileText },
  ];

  return (
    <aside id="sidebar-container" className="fixed left-0 top-0 h-screen w-72 bg-[#edeeec] border-r border-[#becabb] flex flex-col z-50 transition-all duration-300 hidden md:flex">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-lg bg-[#006527] flex items-center justify-center text-white">
            <ShieldAlert size={24} />
          </div>
          <div>
            <h2 className="font-semibold text-lg text-[#006527] leading-tight">สถานการณ์โรคพิษสุนัขบ้า</h2>
            <p className="text-[10px] font-medium text-[#3f4a3e] uppercase tracking-wider">Rabies Surveillance</p>
          </div>
        </div>
        
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  isActive 
                    ? 'bg-[#336ee7] text-white font-bold' 
                    : 'text-[#3f4a3e] hover:bg-[#e1e3e1] hover:text-black'
                }`}
              >
                <Icon size={20} />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
      
      <div className="mt-auto p-6 space-y-4">
        <button 
          onClick={onAddNewCase}
          className="w-full py-3 bg-[#006527] hover:bg-[#004d1e] text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#006527]/20 hover:opacity-90 active:scale-95 transition-all cursor-pointer"
        >
          <Plus size={20} />
          Add New Case
        </button>
        
        <div className="pt-4 border-t border-[#becabb]">
          <button 
            onClick={() => onViewChange('settings')}
            className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition-colors ${
              currentView === 'settings' ? 'text-[#006527] font-semibold bg-[#e1e3e1]' : 'text-[#3f4a3e] hover:text-[#006527]'
            }`}
          >
            <Settings size={18} />
            <span>Settings</span>
          </button>
          
          <button 
            onClick={() => onViewChange('support')}
            className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition-colors ${
              currentView === 'support' ? 'text-[#006527] font-semibold bg-[#e1e3e1]' : 'text-[#3f4a3e] hover:text-[#006527]'
            }`}
          >
            <HelpCircle size={18} />
            <span>Support</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
