import { motion } from 'framer-motion';
import { BarChart2, BookOpen, Star, TrendingUp, Clock, CheckCircle, Zap } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { MOCK_BOOKINGS, CHART_DATA } from '../utils/mockData';
import { useAuth } from '../hooks/useAuth';
import { useBookings } from '../hooks/useBookings';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="glass rounded-xl px-3 py-2 border border-white/10 text-xs">
        <p className="text-gray-400 mb-1">{label}</p>
        {payload.map(p => (
          <p key={p.name} style={{ color: p.color }}>{p.name}: {p.value}</p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const { user } = useAuth();
  const { bookings, loading: bookingsLoading, clearCompletedBookings, removeBooking } = useBookings();

  // Calculate real stats from bookings
  const completedBookings = bookings.filter(b => b.status === 'completed');
  const upcomingBookings = bookings.filter(b => b.status === 'upcoming');
  const avgRating = completedBookings.length > 0
    ? (completedBookings.reduce((sum, b) => sum + (b.rating || 0), 0) / completedBookings.length).toFixed(1)
    : '0.0';

  const STATS = [
    { label: 'Total Bookings', value: bookings.length.toString(), icon: BookOpen, color: '#00d4ff', trend: `${upcomingBookings.length} upcoming` },
    { label: 'Completed', value: completedBookings.length.toString(), icon: CheckCircle, color: '#06ffd4', trend: `${completedBookings.length > 0 ? Math.round((completedBookings.length / bookings.length) * 100) : 0}% completion` },
    { label: 'Avg Rating Given', value: avgRating, icon: Star, color: '#fbbf24', trend: completedBookings.length > 0 ? 'You rate high!' : 'No ratings yet' },
    { label: 'Hours Saved', value: (completedBookings.length * 2).toString() + 'h', icon: Clock, color: '#8b5cf6', trend: 'vs DIY estimate' },
  ];

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-1">
          <img src={user?.avatar} alt="" className="w-10 h-10 rounded-xl ring-2 ring-neon-blue/30" />
          <div>
            <h1 className="text-2xl font-display font-700 text-white" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>
              Welcome back, {user?.displayName?.split(' ')[0]}! 👋
            </h1>
            <p className="text-gray-500 text-sm">Here's your service overview</p>
          </div>
        </div>
      </motion.div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {STATS.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -2 }}
              className="glass rounded-2xl p-4"
              style={{ border: `1px solid ${s.color}20` }}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                  style={{ background: `${s.color}15` }}>
                  <Icon size={16} style={{ color: s.color }} />
                </div>
                <TrendingUp size={12} className="text-gray-600" />
              </div>
              <div className="text-2xl font-display font-700 text-white" style={{ fontFamily: 'Syne, sans-serif' }}>{s.value}</div>
              <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
              <div className="text-xs mt-1" style={{ color: s.color }}>{s.trend}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Charts row */}
      <div className="grid md:grid-cols-2 gap-5">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="glass rounded-2xl p-4"
        >
          <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
            <BarChart2 size={14} style={{ color: '#00d4ff' }} /> Booking Activity
          </h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={CHART_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="bookings" fill="url(#barGrad)" radius={[4,4,0,0]} />
              <defs>
                <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00d4ff" stopOpacity={0.8} />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.3} />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="glass rounded-2xl p-4"
        >
          <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
            <TrendingUp size={14} style={{ color: '#8b5cf6' }} /> Spending Trend
          </h3>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={CHART_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="revenue" stroke="#8b5cf6" strokeWidth={2} dot={{ fill: '#8b5cf6', r: 3 }} />
              <defs>
                <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#00d4ff" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Booking history */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="glass rounded-2xl p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-white flex items-center gap-2">
            <BookOpen size={14} style={{ color: '#06ffd4' }} /> Recent Bookings
          </h3>
          <span className="text-xs text-gray-600">Timeline</span>
        </div>

        <div className="space-y-3">
          {bookingsLoading ? (
            <div className="text-center py-8">
              <div className="w-6 h-6 border-2 border-neon-blue/30 border-t-neon-blue rounded-full animate-spin mx-auto mb-2"></div>
              <p className="text-sm text-gray-500">Loading bookings...</p>
            </div>
          ) : bookings.length === 0 ? (
            <div className="text-center py-8">
              <BookOpen size={32} className="text-gray-600 mx-auto mb-2" />
              <p className="text-sm text-gray-500">No bookings yet</p>
              <p className="text-xs text-gray-600 mt-1">Book your first technician service!</p>
            </div>
          ) : (
            bookings.slice(0, 5).map((b, i) => (
              <motion.div
                key={b.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="flex items-center gap-4 p-3 rounded-xl transition-colors hover:bg-white/5 group"
              >
                {/* Timeline dot */}
                <div className="relative flex-shrink-0">
                  <div className={`w-2.5 h-2.5 rounded-full ${b.status === 'completed' ? 'bg-green-400' : 'bg-neon-blue animate-pulse'}`} />
                  {i < bookings.slice(0, 5).length - 1 && (
                    <div className="absolute top-3 left-1/2 -translate-x-1/2 w-px h-8 bg-white/5" />
                  )}
                </div>

                <img src={b.technicianAvatar} className="w-9 h-9 rounded-xl flex-shrink-0" alt="" />
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-white">{b.service}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      b.status === 'completed' ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
                      'bg-neon-blue/10 text-neon-blue border border-neon-blue/20'
                    }`}>
                      {b.status === 'completed' ? '✓ Done' : '⏳ Upcoming'}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">{b.technicianName} · {b.date} {b.time}</p>
                </div>

                <div className="text-right flex items-center gap-2">
                  <div className="text-sm font-semibold text-white">{b.amount}</div>
                  {b.status === 'completed' && b.rating && <div className="text-xs text-yellow-400">{'★'.repeat(b.rating)}</div>}
                  
                  {/* Delete button for past bookings */}
                  {(() => {
                    const bookingDate = new Date(`${b.date} ${b.time}`);
                    const now = new Date();
                    const isPast = bookingDate < now;
                    
                    if (isPast || b.status === 'completed') {
                      return (
                        <button
                          onClick={() => removeBooking(b.id)}
                          className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-300 text-xs transition-opacity"
                          title="Delete booking"
                        >
                          🗑️
                        </button>
                      );
                    }
                    return null;
                  })()}
                </div>
              </motion.div>
            ))
          )}
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-3"
      >
        {[
          { label: 'Book a Service', desc: 'Find an expert now', icon: '⚡', href: '/find', color: '#00d4ff' },
          { label: 'Clear Completed', desc: 'Remove old bookings', icon: '🗑️', onClick: clearCompletedBookings, color: '#ef4444' },
          { label: 'Message Technician', desc: 'Chat with your expert', icon: '💬', href: '#', color: '#8b5cf6' },
          { label: 'Rate Last Service', desc: 'Share your experience', icon: '⭐', href: '#', color: '#fbbf24' },
        ].map((a) => (
          a.onClick ? (
            <motion.button
              key={a.label}
              onClick={a.onClick}
              whileHover={{ y: -2 }}
              className="glass rounded-2xl p-4 flex items-center gap-3 glass-hover"
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                style={{ background: `${a.color}10`, border: `1px solid ${a.color}20` }}>
                {a.icon}
              </div>
              <div>
                <p className="text-sm font-medium text-white">{a.label}</p>
                <p className="text-xs text-gray-600">{a.desc}</p>
              </div>
            </motion.button>
          ) : (
            <motion.a
              key={a.label}
              href={a.href}
              whileHover={{ y: -2 }}
              className="glass rounded-2xl p-4 flex items-center gap-3 glass-hover"
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                style={{ background: `${a.color}10`, border: `1px solid ${a.color}20` }}>
                {a.icon}
              </div>
              <div>
                <p className="text-sm font-medium text-white">{a.label}</p>
                <p className="text-xs text-gray-600">{a.desc}</p>
              </div>
            </motion.a>
          )
        ))}
      </motion.div>
    </div>
  );
}
