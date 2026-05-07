import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Search, Menu, Moon, Sun, Zap, Settings, LogOut, User } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useTheme, THEMES } from '../../hooks/useTheme';
import toast from 'react-hot-toast';

const NOTIFICATIONS = [
  { id: 1, text: 'Arif Rahman is on the way!', time: '2m ago', type: 'arrival', unread: true },
  { id: 2, text: 'Booking #B002 confirmed', time: '15m ago', type: 'booking', unread: true },
  { id: 3, text: 'New review posted', time: '1h ago', type: 'review', unread: false },
];

export default function TopBar({ onMenuClick }) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();
  const unreadCount = NOTIFICATIONS.filter(n => n.unread).length;

  const handleLogout = async () => {
    await logout();
    toast.success('Signed out successfully');
    navigate('/');
  };

  return (
    <header className="flex items-center justify-between px-4 md:px-6 h-14 border-b border-white/5 glass relative z-20">
      {/* Left */}
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="md:hidden text-gray-400 hover:text-white">
          <Menu size={20} />
        </button>
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg glass w-64">
          <Search size={14} className="text-gray-500" />
          <input
            placeholder="Search services, technicians..."
            className="bg-transparent text-sm text-gray-300 placeholder-gray-600 outline-none w-full"
          />
          <kbd className="hidden md:flex text-xs text-gray-600 bg-white/5 px-1.5 py-0.5 rounded">⌘K</kbd>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        {/* Theme */}
        <div className="relative">
          <button
            onClick={() => { setThemeOpen(!themeOpen); setNotifOpen(false); setProfileOpen(false); }}
            className="w-8 h-8 rounded-lg glass flex items-center justify-center text-gray-400 hover:text-white transition-colors"
          >
            {theme === 'dark' ? <Moon size={15} /> : <Sun size={15} />}
          </button>
          <AnimatePresence>
            {themeOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className="absolute right-0 top-10 glass rounded-xl p-2 w-36 border border-white/10 shadow-xl z-50"
              >
                {Object.entries(THEMES).map(([key, val]) => (
                  <button
                    key={key}
                    onClick={() => { setTheme(key); setThemeOpen(false); }}
                    className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${theme === key ? 'text-neon-blue' : 'text-gray-400 hover:text-white'}`}
                  >
                    <div className="w-3 h-3 rounded-full" style={{ background: val.accent }} />
                    {val.name}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); setThemeOpen(false); }}
            className="w-8 h-8 rounded-lg glass flex items-center justify-center text-gray-400 hover:text-white transition-colors relative"
          >
            <Bell size={15} />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 notif-badge rounded-full text-xs flex items-center justify-center text-white font-bold">
                {unreadCount}
              </span>
            )}
          </button>
          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className="absolute right-0 top-10 glass rounded-xl w-72 border border-white/10 shadow-xl z-50 overflow-hidden"
              >
                <div className="p-3 border-b border-white/5 flex items-center justify-between">
                  <span className="text-sm font-semibold">Notifications</span>
                  <span className="text-xs text-neon-blue cursor-pointer">Mark all read</span>
                </div>
                {NOTIFICATIONS.map((n) => (
                  <div key={n.id} className={`p-3 flex gap-3 items-start hover:bg-white/5 transition-colors cursor-pointer ${n.unread ? 'border-l-2 border-neon-blue' : ''}`}>
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-sm flex-shrink-0"
                      style={{ background: 'rgba(0,212,255,0.1)' }}>
                      {n.type === 'arrival' ? '🚗' : n.type === 'booking' ? '📋' : '⭐'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-300">{n.text}</p>
                      <p className="text-xs text-gray-600 mt-0.5">{n.time}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Live indicator */}
        <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full glass border border-green-500/20">
          <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs text-green-400 font-mono">LIVE</span>
        </div>

        {/* Profile */}
        {user ? (
          <div className="relative">
            <button
              onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); setThemeOpen(false); }}
              className="flex items-center gap-2"
            >
              <img src={user.avatar} alt="" className="w-7 h-7 rounded-full ring-1 ring-neon-blue/40" />
            </button>
            <AnimatePresence>
              {profileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="absolute right-0 top-10 glass rounded-xl w-48 border border-white/10 shadow-xl z-50 overflow-hidden"
                >
                  <div className="p-3 border-b border-white/5">
                    <p className="text-sm font-medium text-white">{user.displayName}</p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                  </div>
                  <div className="p-1">
                    <Link to="/dashboard" onClick={() => setProfileOpen(false)}>
                      <div className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/5 text-sm text-gray-300 hover:text-white transition-colors">
                        <User size={14} /> Profile
                      </div>
                    </Link>
                    <button onClick={handleLogout} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-red-500/10 text-sm text-gray-300 hover:text-red-400 transition-colors">
                      <LogOut size={14} /> Sign Out
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          <Link to="/auth">
            <button className="btn-primary text-xs px-3 py-1.5 rounded-lg font-medium">
              <span>Sign In</span>
            </button>
          </Link>
        )}
      </div>
    </header>
  );
}
