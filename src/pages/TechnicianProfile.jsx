import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, MapPin, Clock, CheckCircle, MessageCircle, ArrowLeft, Shield, Zap, Award } from 'lucide-react';
import { MOCK_TECHNICIANS } from '../utils/mockData';
import StarRating from '../components/ui/StarRating';

const MOCK_REVIEWS = [
  { name: 'Rahim K.', rating: 5, text: 'Excellent service! Fixed my fiber connection super fast. Highly recommend.', date: '2 days ago', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=rahim' },
  { name: 'Priya S.', rating: 5, text: 'Professional, punctual and very knowledgeable. Will book again.', date: '1 week ago', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=priya' },
  { name: 'Karim A.', rating: 4, text: 'Great work overall. Came on time and solved the issue quickly.', date: '2 weeks ago', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=karim' },
];

export default function TechnicianProfile() {
  const { id } = useParams();
  const tech = MOCK_TECHNICIANS.find(t => t.id === id) || MOCK_TECHNICIANS[0];

  const ratingDist = [
    { stars: 5, pct: 78 },
    { stars: 4, pct: 14 },
    { stars: 3, pct: 5 },
    { stars: 2, pct: 2 },
    { stars: 1, pct: 1 },
  ];

  return (
    <div className="min-h-screen p-6 max-w-5xl mx-auto">
      {/* Back */}
      <Link to="/find">
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft size={16} /> Back to Search
        </motion.button>
      </Link>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main profile */}
        <div className="lg:col-span-2 space-y-5">
          {/* Header card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-2xl overflow-hidden"
            style={{ border: '1px solid rgba(0,212,255,0.15)' }}
          >
            {/* Banner */}
            <div className="relative h-28"
              style={{ background: 'linear-gradient(135deg, rgba(0,212,255,0.15), rgba(139,92,246,0.15))' }}>
              <div className="absolute inset-0 cyber-grid-bg opacity-30" />
              {tech.badges.map((b, i) => (
                <span key={b} className="absolute top-3 right-3 mr-0 text-xs px-2 py-0.5 rounded-full"
                  style={{ right: `${12 + i * 90}px`, background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(0,212,255,0.3)', color: '#00d4ff' }}>
                  {b}
                </span>
              ))}
            </div>

            <div className="p-5 -mt-10 relative">
              <div className="flex items-end justify-between mb-4">
                <div className="relative">
                  <img src={tech.avatar} alt={tech.name}
                    className="w-20 h-20 rounded-2xl ring-4 ring-dark-900"
                    style={{ border: '2px solid rgba(0,212,255,0.4)' }} />
                  <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-dark-900 ${tech.available ? 'status-online' : 'status-offline'}`} />
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${tech.available ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-gray-500/10 text-gray-400 border border-gray-500/20'}`}>
                    {tech.available ? '● Available Now' : '● Currently Busy'}
                  </span>
                </div>
              </div>

              <h1 className="text-2xl font-display font-700 text-white mb-0.5" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>
                {tech.name}
              </h1>
              <p className="text-gray-400 text-sm mb-3">{tech.specialty}</p>
              <p className="text-gray-500 text-sm leading-relaxed">{tech.bio}</p>

              <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-white/5">
                {[
                  { icon: Star, val: tech.rating, label: 'Rating', color: '#fbbf24' },
                  { icon: CheckCircle, val: tech.completedJobs, label: 'Jobs Done', color: '#06ffd4' },
                  { icon: Clock, val: tech.responseTime, label: 'Response', color: '#8b5cf6' },
                ].map((s) => {
                  const Icon = s.icon;
                  return (
                    <div key={s.label} className="text-center">
                      <Icon size={18} className="mx-auto mb-1" style={{ color: s.color }} />
                      <div className="text-lg font-bold text-white">{s.val}</div>
                      <div className="text-xs text-gray-600">{s.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass rounded-2xl p-5"
          >
            <h3 className="font-semibold text-white mb-3">Services Offered</h3>
            <div className="flex flex-wrap gap-2">
              {tech.services.map(s => (
                <span key={s} className="px-3 py-1.5 rounded-xl text-sm text-gray-300"
                  style={{ background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.2)' }}>
                  {s}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Reviews */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="glass rounded-2xl p-5"
          >
            <h3 className="font-semibold text-white mb-4">Customer Reviews</h3>

            {/* Rating breakdown */}
            <div className="flex gap-4 mb-5 p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.02)' }}>
              <div className="text-center">
                <div className="text-4xl font-display font-800 gradient-text" style={{ fontFamily: 'Syne, sans-serif' }}>{tech.rating}</div>
                <StarRating value={Math.round(tech.rating)} readonly size={14} />
                <div className="text-xs text-gray-600 mt-1">{tech.reviews} reviews</div>
              </div>
              <div className="flex-1 space-y-1.5">
                {ratingDist.map(r => (
                  <div key={r.stars} className="flex items-center gap-2 text-xs">
                    <span className="text-gray-500 w-4">{r.stars}★</span>
                    <div className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${r.pct}%` }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                        className="h-full rounded-full progress-bar"
                      />
                    </div>
                    <span className="text-gray-600 w-6">{r.pct}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {MOCK_REVIEWS.map((r, i) => (
                <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.1 }}
                  className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.02)' }}>
                  <div className="flex items-center gap-2 mb-1.5">
                    <img src={r.avatar} className="w-7 h-7 rounded-full" alt="" />
                    <span className="text-sm font-medium text-white">{r.name}</span>
                    <StarRating value={r.rating} readonly size={12} />
                    <span className="text-xs text-gray-600 ml-auto">{r.date}</span>
                  </div>
                  <p className="text-sm text-gray-400">{r.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Booking card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass rounded-2xl p-5 sticky top-4"
            style={{ border: '1px solid rgba(0,212,255,0.2)' }}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-2xl font-bold text-white">{tech.price}</div>
                <div className="text-xs text-gray-500">Starting rate</div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 text-xs text-green-400">
                  <MapPin size={11} /> {tech.distance}
                </div>
                <div className="text-xs text-gray-600">from you</div>
              </div>
            </div>

            <Link to={`/book/${tech.id}`}>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="btn-primary w-full py-3 rounded-xl font-semibold text-sm ripple flex items-center justify-center gap-2 mb-3"
                disabled={!tech.available}
              >
                <span>{tech.available ? '⚡ Book Instantly' : '📅 Schedule Later'}</span>
              </motion.button>
            </Link>

            <button className="w-full py-2.5 rounded-xl text-sm text-gray-400 hover:text-white transition-colors flex items-center justify-center gap-2 neon-btn">
              <MessageCircle size={14} /> Message Technician
            </button>

            <div className="mt-4 space-y-2">
              {[
                { icon: Shield, text: 'Verified & Background Checked', color: '#00d4ff' },
                { icon: Zap, text: 'Fast Response Guaranteed', color: '#8b5cf6' },
                { icon: Award, text: 'Satisfaction Guarantee', color: '#06ffd4' },
              ].map((f) => {
                const Icon = f.icon;
                return (
                  <div key={f.text} className="flex items-center gap-2 text-xs text-gray-500">
                    <Icon size={12} style={{ color: f.color }} />
                    {f.text}
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Portfolio */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="glass rounded-2xl p-4"
          >
            <h4 className="text-sm font-semibold text-white mb-3">Portfolio</h4>
            <div className="grid grid-cols-2 gap-2">
              {tech.portfolio.map((img, i) => (
                <motion.div key={i} whileHover={{ scale: 1.03 }}
                  className="aspect-video rounded-xl overflow-hidden relative group">
                  <img src={img} alt="" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-neon-blue/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
