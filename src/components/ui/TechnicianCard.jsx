import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, MapPin, Clock, CheckCircle, Zap } from 'lucide-react';

export default function TechnicianCard({ tech, index = 0, featured = false }) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      whileHover={{ y: -4, scale: 1.01 }}
      className="glass rounded-2xl overflow-hidden group cursor-pointer tilt-card"
      style={{
        border: featured ? '1px solid rgba(0, 212, 255, 0.3)' : '1px solid rgba(255,255,255,0.07)',
        boxShadow: featured ? '0 0 30px rgba(0,212,255,0.1)' : 'none',
      }}
    >
      {/* Top banner */}
      <div className="relative h-20 overflow-hidden"
        style={{ background: `linear-gradient(135deg, rgba(0,212,255,0.15), rgba(139,92,246,0.15))` }}>
        <div className="absolute inset-0 cyber-grid-bg opacity-30" />
        
        {/* Available badge */}
        <div className={`absolute top-3 right-3 flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
          tech.available ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-gray-500/20 text-gray-400 border border-gray-500/30'
        }`}>
          <div className={`w-1.5 h-1.5 rounded-full ${tech.available ? 'bg-green-400 animate-pulse' : 'bg-gray-500'}`} />
          {tech.available ? 'Available' : 'Busy'}
        </div>
        
        {featured && (
          <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-0.5 rounded-full bg-neon-blue/20 border border-neon-blue/30 text-xs text-neon-blue">
            <Zap size={10} /> AI Pick
          </div>
        )}
      </div>

      {/* Avatar overlap */}
      <div className="relative px-4 pb-4">
        <div className="flex items-end justify-between -mt-8 mb-3">
          <div className="relative">
            <img 
              src={tech.avatar} 
              alt={tech.name}
              className="w-16 h-16 rounded-2xl ring-2 ring-dark-900 bg-dark-700"
              style={{ border: '2px solid rgba(0,212,255,0.3)' }}
            />
            <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-dark-900 ${tech.available ? 'status-online' : 'status-offline'}`} />
          </div>
          <div className="flex items-center gap-1 px-2 py-1 rounded-xl glass">
            <Star size={12} className="star-filled" />
            <span className="text-sm font-bold text-white">{tech.rating}</span>
            <span className="text-xs text-gray-500">({tech.reviews})</span>
          </div>
        </div>

        {/* Info */}
        <h3 className="font-display font-700 text-white text-base mb-0.5" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>
          {tech.name}
        </h3>
        <p className="text-xs text-gray-400 mb-3">{tech.specialty}</p>

        {/* Badges */}
        <div className="flex flex-wrap gap-1 mb-3">
          {tech.badges.slice(0, 2).map(b => (
            <span key={b} className="text-xs px-2 py-0.5 rounded-full"
              style={{ background: 'rgba(0,212,255,0.08)', color: '#00d4ff', border: '1px solid rgba(0,212,255,0.2)' }}>
              {b}
            </span>
          ))}
        </div>

        {/* Stats row */}
        <div className="flex items-center gap-3 text-xs text-gray-500 mb-4">
          <div className="flex items-center gap-1">
            <MapPin size={11} style={{ color: '#00d4ff' }} />
            <span>{tech.distance}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock size={11} style={{ color: '#8b5cf6' }} />
            <span>{tech.responseTime}</span>
          </div>
          <div className="flex items-center gap-1">
            <CheckCircle size={11} style={{ color: '#06ffd4' }} />
            <span>{tech.completedJobs} jobs</span>
          </div>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-lg font-bold text-white">{tech.price}</span>
          </div>
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            className="btn-primary px-4 py-2 rounded-xl text-xs font-semibold ripple"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              navigate(`/book/${tech.id}`);
            }}
          >
            <span>Book Now</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
