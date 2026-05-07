import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../hooks/useAuth';
import {
  Home, Search, User, BookOpen, BarChart2, Settings,
  Shield, Info, Phone, Wifi, ChevronLeft, ChevronRight, LogOut, X
} from 'lucide-react';

const NAV_ITEMS = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/find', label: 'Find Technician', icon: Search },
  { path: '/dashboard', label: 'Dashboard', icon: BarChart2, auth: true },
  { path: '/admin', label: 'Admin Panel', icon: Shield, admin: true },
  { path: '/about', label: 'About', icon: Info },
  { path: '/contact', label: 'Contact', icon: Phone },
];

export default function Sidebar({ collapsed, mobileOpen, onMobileClose, onToggle }) {
  const location = useLocation();
  const { user, logout } = useAuth();

  const visibleItems = NAV_ITEMS.filter(item => {
    if (item.admin && user?.role !== 'admin') return false;
    return true;
  });

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.aside
        className="hidden md:flex flex-col h-full z-40 relative"
        animate={{ width: collapsed ? 72 : 260 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        style={{
          background: 'linear-gradient(180deg, rgba(5,13,26,0.98) 0%, rgba(2,5,16,0.98) 100%)',
          borderRight: '1px solid rgba(0, 212, 255, 0.1)',
        }}
      >
        <SidebarContent collapsed={collapsed} onToggle={onToggle} visibleItems={visibleItems} location={location} user={user} logout={logout} />
      </motion.aside>

      {/* Mobile Sidebar */}
      <motion.aside
        className="md:hidden fixed left-0 top-0 h-full z-40 w-64"
        initial={false}
        animate={{ x: mobileOpen ? 0 : -280 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        style={{
          background: 'linear-gradient(180deg, rgba(5,13,26,0.99) 0%, rgba(2,5,16,0.99) 100%)',
          borderRight: '1px solid rgba(0, 212, 255, 0.1)',
        }}
      >
        <div className="flex justify-end p-4">
          <button onClick={onMobileClose} className="text-gray-400 hover:text-white">
            <X size={20} />
          </button>
        </div>
        <SidebarContent collapsed={false} onToggle={onToggle} visibleItems={visibleItems} location={location} user={user} logout={logout} mobile />
      </motion.aside>
    </>
  );
}

function SidebarContent({ collapsed, onToggle, visibleItems, location, user, logout, mobile }) {
  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-4 flex items-center gap-3 border-b border-white/5">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #00d4ff, #8b5cf6)' }}>
          <Wifi size={18} className="text-white" />
        </div>
        {!collapsed && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col">
            <span className="font-display font-800 text-sm leading-none" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>
              <span className="gradient-text">NetCare</span>
            </span>
            <span className="text-xs text-gray-500 mt-0.5">Finder Pro</span>
          </motion.div>
        )}
        {!mobile && (
          <button
            onClick={onToggle}
            className="ml-auto text-gray-500 hover:text-neon-blue transition-colors"
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1">
        {visibleItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link key={item.path} to={item.path}>
              <motion.div
                whileHover={{ x: collapsed ? 0 : 4 }}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative ${
                  isActive
                    ? 'text-white'
                    : 'text-gray-500 hover:text-gray-300'
                }`}
                style={isActive ? {
                  background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.15), rgba(139, 92, 246, 0.1))',
                  borderLeft: '2px solid #00d4ff',
                  paddingLeft: '10px',
                } : {}}
              >
                <Icon size={18} className={`flex-shrink-0 ${isActive ? 'text-neon-blue' : ''}`}
                  style={isActive ? { color: '#00d4ff' } : {}} />
                {!collapsed && (
                  <span className="text-sm font-medium" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                    {item.label}
                  </span>
                )}
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 rounded-xl -z-10"
                    style={{ background: 'linear-gradient(135deg, rgba(0,212,255,0.08), rgba(139,92,246,0.05))' }}
                  />
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* User section */}
      <div className="p-3 border-t border-white/5">
        {user ? (
          <div className={`flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
            <img src={user.avatar} alt={user.displayName} className="w-8 h-8 rounded-full ring-1 ring-neon-blue/30" />
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-white truncate">{user.displayName}</p>
                <p className="text-xs text-gray-500 truncate">{user.role}</p>
              </div>
            )}
            {!collapsed && (
              <button onClick={logout} className="text-gray-500 hover:text-red-400 transition-colors">
                <LogOut size={15} />
              </button>
            )}
          </div>
        ) : (
          <Link to="/auth">
            <div className={`flex items-center gap-2 px-3 py-2 rounded-xl neon-btn text-xs text-neon-blue ${collapsed ? 'justify-center' : ''}`}>
              <User size={15} />
              {!collapsed && <span>Sign In</span>}
            </div>
          </Link>
        )}
      </div>
    </div>
  );
}
