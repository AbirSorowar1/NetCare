import { motion } from 'framer-motion';
import { Users, BookOpen, TrendingUp, Shield, Star, Zap, AlertCircle, CheckCircle } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { MOCK_TECHNICIANS, CHART_DATA, ADMIN_STATS } from '../utils/mockData';

const LIVE_ACTIVITY = [
  { type: 'booking', text: 'New booking — Fiber Setup · Mirpur', time: '2s ago', color: '#00d4ff' },
  { type: 'join', text: 'New technician registered · Uttara', time: '14s ago', color: '#06ffd4' },
  { type: 'complete', text: 'Job completed — Arif Rahman #B445', time: '1m ago', color: '#10b981' },
  { type: 'review', text: 'New 5★ review — Sumaiya Akter', time: '3m ago', color: '#fbbf24' },
  { type: 'booking', text: 'New booking — Smart Home Setup', time: '5m ago', color: '#00d4ff' },
];

const PIE_DATA = [
  { name: 'Fiber', value: 35, color: '#00d4ff' },
  { name: 'WiFi', value: 28, color: '#8b5cf6' },
  { name: 'Security', value: 18, color: '#06ffd4' },
  { name: 'Cable', value: 12, color: '#ff006e' },
  { name: 'Smart Home', value: 7, color: '#f59e0b' },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="glass rounded-xl px-3 py-2 border border-white/10 text-xs">
        <p className="text-gray-400">{label}</p>
        {payload.map(p => (
          <p key={p.name} style={{ color: p.color }}>{p.name}: {p.value}</p>
        ))}
      </div>
    );
  }
  return null;
};

const ADMIN_STAT_CARDS = [
  { label: 'Total Users', value: ADMIN_STATS.totalUsers.toLocaleString(), icon: Users, color: '#00d4ff', trend: '+8.2%' },
  { label: 'Active Bookings', value: ADMIN_STATS.activeBookings, icon: BookOpen, color: '#8b5cf6', trend: 'Live', pulse: true },
  { label: 'Total Revenue', value: ADMIN_STATS.totalRevenue, icon: TrendingUp, color: '#06ffd4', trend: ADMIN_STATS.growth },
  { label: 'Technicians', value: ADMIN_STATS.technicians, icon: Shield, color: '#f59e0b', trend: '12 pending' },
];

export default function AdminPanel() {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-green-400 font-mono">ADMIN · LIVE DASHBOARD</span>
          </div>
          <h1 className="text-2xl font-display font-700 text-white" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>
            Admin Control Center
          </h1>
        </div>
        <div className="glass px-3 py-1.5 rounded-xl text-xs text-gray-500 border border-white/5">
          Last updated: just now
        </div>
      </motion.div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {ADMIN_STAT_CARDS.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="glass rounded-2xl p-4 relative overflow-hidden"
              style={{ border: `1px solid ${s.color}20` }}
            >
              <div className="absolute top-0 right-0 w-20 h-20 rounded-full blur-2xl opacity-10"
                style={{ background: s.color, transform: 'translate(30%, -30%)' }} />
              <div className="flex items-center justify-between mb-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ background: `${s.color}15` }}>
                  <Icon size={17} style={{ color: s.color }} />
                </div>
                {s.pulse ? (
                  <span className="text-xs flex items-center gap-1 text-green-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" /> Live
                  </span>
                ) : (
                  <span className="text-xs px-2 py-0.5 rounded-full"
                    style={{ background: `${s.color}10`, color: s.color }}>
                    {s.trend}
                  </span>
                )}
              </div>
              <div className="text-2xl font-display font-700 text-white" style={{ fontFamily: 'Syne, sans-serif' }}>{s.value}</div>
              <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Charts row */}
      <div className="grid md:grid-cols-3 gap-5">
        {/* Area chart */}
        <div className="md:col-span-2 glass rounded-2xl p-4">
          <h3 className="text-sm font-semibold text-white mb-4">Revenue & Bookings (6 months)</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={CHART_DATA}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#00d4ff" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="bookGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="bookings" name="Bookings" stroke="#8b5cf6" fill="url(#bookGrad)" strokeWidth={2} />
              <Area type="monotone" dataKey="revenue" name="Revenue (৳)" stroke="#00d4ff" fill="url(#revGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Pie chart */}
        <div className="glass rounded-2xl p-4">
          <h3 className="text-sm font-semibold text-white mb-4">Service Distribution</h3>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={PIE_DATA} cx="50%" cy="50%" innerRadius={45} outerRadius={72} paddingAngle={3} dataKey="value">
                {PIE_DATA.map((entry, i) => (
                  <Cell key={i} fill={entry.color} opacity={0.85} />
                ))}
              </Pie>
              <Tooltip formatter={(value, name) => [`${value}%`, name]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-1 mt-2">
            {PIE_DATA.map(d => (
              <div key={d.name} className="flex items-center gap-1.5 text-xs text-gray-500">
                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: d.color }} />
                {d.name} {d.value}%
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid md:grid-cols-2 gap-5">
        {/* Live activity */}
        <div className="glass rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <h3 className="text-sm font-semibold text-white">Live Activity Feed</h3>
          </div>
          <div className="space-y-2">
            {LIVE_ACTIVITY.map((a, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors"
              >
                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: a.color }} />
                <span className="text-xs text-gray-300 flex-1">{a.text}</span>
                <span className="text-xs text-gray-600 font-mono flex-shrink-0">{a.time}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Top technicians */}
        <div className="glass rounded-2xl p-4">
          <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
            <Star size={13} style={{ color: '#fbbf24' }} /> Top Technicians
          </h3>
          <div className="space-y-3">
            {MOCK_TECHNICIANS.slice(0, 4).map((t, i) => (
              <div key={t.id} className="flex items-center gap-3">
                <span className="text-xs text-gray-600 font-mono w-4">#{i+1}</span>
                <img src={t.avatar} className="w-8 h-8 rounded-xl" alt="" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-white truncate">{t.name}</p>
                  <div className="flex items-center gap-1">
                    <div className="flex-1 h-1 rounded-full bg-white/5 overflow-hidden">
                      <div className="h-full rounded-full progress-bar"
                        style={{ width: `${(t.rating / 5) * 100}%` }} />
                    </div>
                    <span className="text-xs text-gray-500">{t.rating}</span>
                  </div>
                </div>
                <span className="text-xs text-gray-600">{t.completedJobs} jobs</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
