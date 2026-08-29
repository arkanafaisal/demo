import { LogOut, LayoutDashboard } from 'lucide-react';
import { api } from '../utils/api';

interface DashboardProps {
  onLogout: () => void;
}

export function Dashboard({ onLogout }: DashboardProps) {
  const handleLogout = async () => {
    try {
      await api('logout', { method: 'POST' });
    } catch (e) {
      // Ignore errors on logout
    }
    onLogout();
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 p-8">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <header className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3 text-slate-800">
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
              <LayoutDashboard className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-semibold tracking-tight">Dashboard CMS</h1>
          </div>
          
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </header>
        
        <main className="p-12 text-center text-slate-500">
          <p className="text-lg">Selamat datang di CMS Opet Casuals.</p>
          <p className="text-sm mt-2">Ini adalah placeholder untuk fitur-fitur CMS yang akan dibangun.</p>
        </main>
      </div>
    </div>
  );
}
