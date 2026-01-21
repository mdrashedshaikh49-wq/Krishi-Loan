
import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { User } from '../types';
import { Home, ClipboardList, Wallet, HelpCircle, LogOut, User as UserIcon, Newspaper } from 'lucide-react';
import VoiceButton from './VoiceButton';

interface LayoutProps {
  user: User;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: <Home size={22} />, label: 'হোম', path: '/' },
    { icon: <ClipboardList size={22} />, label: 'আবেদন', path: '/apply' },
    { icon: <Newspaper size={22} />, label: 'সংবাদ', path: '/news' },
    { icon: <Wallet size={22} />, label: 'কিস্তি', path: '/repay' },
    { icon: <HelpCircle size={22} />, label: 'সহায়তা', path: '/support' },
  ];

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* Header */}
      <header className="bg-green-700 text-white p-4 shadow-md flex justify-between items-center z-10">
        <div className="flex items-center gap-2">
          <div className="bg-white p-1 rounded-full">
            <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xs">কৃষি</span>
            </div>
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">কৃষি ঋণ</h1>
            <p className="text-[10px] opacity-80">বাংলাদেশি কৃষকের ডিজিটাল বন্ধু</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => navigate('/admin')} className="p-2 bg-green-600 rounded-full hover:bg-green-500" title="অ্যাডমিন প্যানেল">
            <UserIcon size={20} />
          </button>
          <button onClick={onLogout} className="p-2 bg-red-600 rounded-full hover:bg-red-500" title="লগ আউট">
            <LogOut size={20} />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-24 p-4">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-green-100 flex justify-around items-center p-2 z-20 h-20">
        {navItems.map((item) => (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors flex-1 ${
              location.pathname === item.path ? 'text-green-700 font-bold' : 'text-gray-400'
            }`}
          >
            {item.icon}
            <span className="text-[10px]">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Floating Action Voice Trigger */}
      <div className="fixed bottom-24 right-4 z-50">
        <VoiceButton 
          text="সব তথ্য সহজে জানতে এই বাটনটি চাপুন"
          className="bg-green-600 text-white p-3 rounded-full shadow-lg"
          variant="fab"
        />
      </div>
    </div>
  );
};

export default Layout;
