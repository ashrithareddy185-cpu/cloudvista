
import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Search, 
  TrendingUp, 
  Zap, 
  Users, 
  BarChart3,
  Menu,
  X,
  Cloud,
  ChevronRight
} from 'lucide-react';

// Components (defined below for simplicity in single-file-like context but logic is clean)
import DashboardView from './pages/Dashboard';
import ExplorerView from './pages/Explorer';
import ForecastView from './pages/Forecast';
import OptimizationView from './pages/Optimization';
import TeamView from './pages/Teams';
import SystemScaleView from './pages/SystemScale';

type Page = 'dashboard' | 'explorer' | 'forecast' | 'optimization' | 'teams' | 'system';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard Overview', icon: LayoutDashboard },
    { id: 'explorer', label: 'Cost Explorer', icon: Search },
    { id: 'forecast', label: 'Forecast & Budget', icon: TrendingUp },
    { id: 'optimization', label: 'Optimization', icon: Zap },
    { id: 'teams', label: 'Team Insights', icon: Users },
    { id: 'system', label: 'System Insights', icon: BarChart3 },
  ];

  const renderPage = () => {
    switch(activePage) {
      case 'dashboard': return <DashboardView />;
      case 'explorer': return <ExplorerView />;
      case 'forecast': return <ForecastView />;
      case 'optimization': return <OptimizationView />;
      case 'teams': return <TeamView />;
      case 'system': return <SystemScaleView />;
      default: return <DashboardView />;
    }
  };

  return (
    <div className="flex h-screen bg-[#F8F9FB] overflow-hidden">
      {/* Sidebar */}
      <aside 
        className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-white border-r border-gray-200 transition-all duration-300 flex flex-col`}
      >
        <div className="p-6 flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg text-white">
            <Cloud size={24} />
          </div>
          {sidebarOpen && <span className="font-bold text-xl text-gray-800">CloudGov</span>}
        </div>

        <nav className="flex-1 mt-6 px-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActivePage(item.id as Page)}
                className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-blue-50 text-blue-600' 
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Icon size={20} />
                {sidebarOpen && <span className="font-medium text-sm">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="flex items-center gap-2 text-gray-400 hover:text-gray-600 p-2"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            {sidebarOpen && <span className="text-sm">Collapse</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navbar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 z-10">
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <span>Governance</span>
            <ChevronRight size={14} />
            <span className="text-gray-900 font-medium">
              {navItems.find(i => i.id === activePage)?.label}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              Live Demo: System Healthy
            </div>
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs">
              JD
            </div>
          </div>
        </header>

        {/* View Container */}
        <div className="flex-1 overflow-y-auto p-8">
          {renderPage()}
        </div>
      </main>
    </div>
  );
};

export default App;
