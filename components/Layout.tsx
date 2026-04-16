
import React from 'react';
import { 
  ShieldAlert, 
  BarChart3, 
  Database, 
  Settings, 
  LayoutDashboard,
  HelpCircle,
  Menu,
  X,
  Share2
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Analytics' },
    { id: 'analyzer', icon: ShieldAlert, label: 'Real-time Detector' },
    { id: 'connectors', icon: Share2, label: 'Platform Connectors' },
    { id: 'data', icon: Database, label: 'Dataset Explorer' },
    { id: 'theory', icon: BarChart3, label: 'Model Architecture' },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-slate-950 text-slate-200">
      <button 
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-slate-800 rounded-md shadow-lg border border-slate-700"
      >
        {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-slate-900 border-r border-slate-800 transition-transform duration-300 transform
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:relative lg:translate-x-0
      `}>
        <div className="flex flex-col h-full">
          <div className="p-6">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-indigo-600 rounded-lg">
                <ShieldAlert className="text-white" size={24} />
              </div>
              <h1 className="text-xl font-bold tracking-tight text-white">SENTINEL</h1>
            </div>

            <nav className="space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                    ${activeTab === item.id 
                      ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-600/20 shadow-[0_0_15px_rgba(79,70,229,0.1)]' 
                      : 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'}
                  `}
                >
                  <item.icon size={20} />
                  <span className="font-medium">{item.label}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="mt-auto p-6 border-t border-slate-800 space-y-4">
            <div className="flex items-center gap-3 text-sm text-slate-400 px-4">
              <div className={`w-2 h-2 rounded-full animate-pulse ${process.env.GEMINI_API_KEY ? 'bg-emerald-500' : 'bg-amber-500'}`} />
              <span>{process.env.GEMINI_API_KEY ? 'XLM-RoBERTa Online' : 'Hybrid Fallback Mode'}</span>
            </div>
            <button className="flex items-center gap-3 w-full px-4 py-2 text-sm text-slate-400 hover:text-white transition-colors">
              <HelpCircle size={18} />
              <span>Documentation</span>
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto relative bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900/50 via-slate-950 to-slate-950">
        <div className="max-w-7xl mx-auto p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
