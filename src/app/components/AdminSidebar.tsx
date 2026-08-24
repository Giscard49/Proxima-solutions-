import { Link, useLocation } from 'react-router';
import {
  LayoutDashboard,
  Users,
  Briefcase,
  Plus,
  MessageSquare,
  Settings,
  Menu,
  X
} from 'lucide-react';
import { useState } from 'react';

export const AdminSidebar = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuItems = [
    { path: '/admin', icon: <LayoutDashboard size={20} />, label: 'Dashboard', exact: true },
    { path: '/admin/requests', icon: <Users size={20} />, label: 'Client Requests' },
    { path: '/admin/portfolio', icon: <Briefcase size={20} />, label: 'Portfolio Manager' },
    { path: '/admin/add-project', icon: <Plus size={20} />, label: 'Add New Project' },
    { path: '/admin/messages', icon: <MessageSquare size={20} />, label: 'Messages' },
    { path: '/admin/settings', icon: <Settings size={20} />, label: 'Settings' }
  ];

  const isActive = (path: string, exact: boolean = false) => {
    if (exact) {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  const SidebarContent = () => (
    <>
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-500 flex items-center justify-center">
            <span className="font-bold text-white text-xl">D</span>
          </div>
          <div>
            <h2 className="font-bold text-white">Admin Panel</h2>
            <p className="text-xs text-gray-400">DigitalStudio</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            onClick={() => setMobileOpen(false)}
            className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
              isActive(item.path, item.exact)
                ? 'bg-gradient-to-r from-purple-500/20 to-cyan-500/20 text-white border border-purple-500/50'
                : 'text-gray-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            {item.icon}
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10">
        <Link
          to="/"
          className="flex items-center justify-center px-4 py-3 rounded-lg bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white transition-all"
        >
          Back to Website
        </Link>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-[#1a1a1f] border border-white/10 text-white"
      >
        {mobileOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col w-64 bg-[#1a1a1f] border-r border-white/10 h-screen sticky top-0">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      {mobileOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 bg-black/50 z-40"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="lg:hidden fixed left-0 top-0 bottom-0 w-64 bg-[#1a1a1f] border-r border-white/10 z-50 flex flex-col">
            <SidebarContent />
          </aside>
        </>
      )}
    </>
  );
};
