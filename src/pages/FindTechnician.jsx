import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, MapPin, List, Map as MapIcon, Zap, X } from 'lucide-react';
import TechnicianCard from '../components/ui/TechnicianCard';
import { MOCK_TECHNICIANS, SERVICES } from '../utils/mockData';

const SORT_OPTIONS = ['Best Match', 'Nearest', 'Highest Rated', 'Lowest Price'];

export default function FindTechnician() {
  const [view, setView] = useState('grid');
  const [search, setSearch] = useState('');
  const [selectedService, setSelectedService] = useState(null);
  const [sortBy, setSortBy] = useState('Best Match');
  const [showFilters, setShowFilters] = useState(false);
  const [maxDistance, setMaxDistance] = useState(10);
  const [minRating, setMinRating] = useState(0);
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [suggestions, setSuggestions] = useState([]);

  const filtered = MOCK_TECHNICIANS.filter((t) => {
    const matchSearch = !search || t.name.toLowerCase().includes(search.toLowerCase()) || t.specialty.toLowerCase().includes(search.toLowerCase());
    const matchService = !selectedService || t.services.some(s => s.toLowerCase().includes(selectedService.toLowerCase()));
    const matchRating = t.rating >= minRating;
    const matchAvail = !onlyAvailable || t.available;
    return matchSearch && matchService && matchRating && matchAvail;
  });

  useEffect(() => {
    if (search.length > 1) {
      const s = MOCK_TECHNICIANS.filter(t => 
        t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.specialty.toLowerCase().includes(search.toLowerCase())
      ).slice(0, 3);
      setSuggestions(s);
    } else {
      setSuggestions([]);
    }
  }, [search]);

  return (
    <div className="min-h-screen p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-3xl font-display font-700 text-white mb-1" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>
          Find a Technician
        </h1>
        <p className="text-gray-500 text-sm">{filtered.length} experts available near Dhaka</p>
      </motion.div>

      {/* Search + Filter Bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col md:flex-row gap-3 mb-6"
      >
        {/* Search */}
        <div className="relative flex-1">
          <div className="flex items-center gap-2 glass rounded-xl px-4 py-3 neon-border">
            <Search size={16} className="text-gray-500 flex-shrink-0" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search technician, service..."
              className="bg-transparent text-sm text-white placeholder-gray-600 outline-none w-full input-neon"
            />
            {search && (
              <button onClick={() => setSearch('')} className="text-gray-500 hover:text-white">
                <X size={14} />
              </button>
            )}
          </div>
          {/* Suggestions */}
          {suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 glass rounded-xl border border-white/10 z-20 overflow-hidden">
              {suggestions.map((t) => (
                <Link key={t.id} to={`/technician/${t.id}`}>
                  <div className="flex items-center gap-3 px-4 py-2.5 hover:bg-white/5 transition-colors">
                    <img src={t.avatar} className="w-7 h-7 rounded-lg" alt="" />
                    <div>
                      <p className="text-sm text-white">{t.name}</p>
                      <p className="text-xs text-gray-500">{t.specialty}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Filter toggle */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm transition-all ${showFilters ? 'neon-border text-neon-blue' : 'glass text-gray-400 hover:text-white'}`}
        >
          <SlidersHorizontal size={16} /> Filters
        </button>

        {/* View toggle */}
        <div className="flex glass rounded-xl p-1 gap-1">
          <button
            onClick={() => setView('grid')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs transition-all ${view === 'grid' ? 'text-white' : 'text-gray-500'}`}
            style={view === 'grid' ? { background: 'rgba(0,212,255,0.15)' } : {}}
          >
            <List size={14} /> Grid
          </button>
          <button
            onClick={() => setView('map')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs transition-all ${view === 'map' ? 'text-white' : 'text-gray-500'}`}
            style={view === 'map' ? { background: 'rgba(0,212,255,0.15)' } : {}}
          >
            <MapIcon size={14} /> Map
          </button>
        </div>
      </motion.div>

      {/* Filter Panel */}
      {showFilters && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="glass rounded-xl p-4 mb-5 border border-white/8"
        >
          <div className="grid md:grid-cols-4 gap-4">
            <div>
              <label className="text-xs text-gray-500 mb-2 block">Service Type</label>
              <div className="flex flex-wrap gap-1.5">
                {SERVICES.map(s => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedService(selectedService === s.name ? null : s.name)}
                    className="text-xs px-2.5 py-1 rounded-full transition-all"
                    style={selectedService === s.name ? {
                      background: 'rgba(0,212,255,0.2)',
                      border: '1px solid rgba(0,212,255,0.5)',
                      color: '#00d4ff',
                    } : {
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: '#9ca3af',
                    }}
                  >
                    {s.icon} {s.name}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-2 block">Min Rating: {minRating}★</label>
              <input type="range" min="0" max="5" step="0.5" value={minRating}
                onChange={e => setMinRating(parseFloat(e.target.value))}
                className="w-full accent-neon-blue" />
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-2 block">Max Distance: {maxDistance}km</label>
              <input type="range" min="1" max="20" value={maxDistance}
                onChange={e => setMaxDistance(parseInt(e.target.value))}
                className="w-full accent-neon-blue" />
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-2 block">Sort By</label>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="w-full bg-dark-700 text-sm text-gray-300 rounded-lg px-3 py-2 border border-white/10 outline-none"
              >
                {SORT_OPTIONS.map(o => <option key={o}>{o}</option>)}
              </select>
              <label className="flex items-center gap-2 mt-2 cursor-pointer">
                <input type="checkbox" checked={onlyAvailable} onChange={e => setOnlyAvailable(e.target.checked)}
                  className="accent-neon-blue w-3.5 h-3.5" />
                <span className="text-xs text-gray-400">Available only</span>
              </label>
            </div>
          </div>
        </motion.div>
      )}

      {/* Service pills */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        <button
          onClick={() => setSelectedService(null)}
          className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs transition-all"
          style={!selectedService ? {
            background: 'linear-gradient(135deg, rgba(0,212,255,0.2), rgba(139,92,246,0.2))',
            border: '1px solid rgba(0,212,255,0.4)',
            color: '#00d4ff',
          } : {
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.08)',
            color: '#9ca3af',
          }}
        >
          <Zap size={11} /> All Services
        </button>
        {SERVICES.map(s => (
          <button
            key={s.id}
            onClick={() => setSelectedService(selectedService === s.name ? null : s.name)}
            className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs transition-all"
            style={selectedService === s.name ? {
              background: `${s.color}20`,
              border: `1px solid ${s.color}50`,
              color: s.color,
            } : {
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              color: '#9ca3af',
            }}
          >
            {s.icon} {s.name}
          </button>
        ))}
      </div>

      {/* Map View */}
      {view === 'map' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="relative rounded-2xl overflow-hidden mb-6"
          style={{ height: 400, border: '1px solid rgba(0,212,255,0.2)' }}
        >
          <div className="absolute inset-0 flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #020510, #050d1a)' }}>
            {/* Fake map visualization */}
            <div className="absolute inset-0 cyber-grid-bg opacity-50" />
            <div className="relative z-10 text-center">
              <div className="text-4xl mb-3">🗺️</div>
              <p className="text-gray-400 text-sm mb-2">Interactive Map</p>
              <p className="text-xs text-gray-600">Showing {filtered.length} technicians near Dhaka</p>
              
              {/* Fake markers */}
              {MOCK_TECHNICIANS.slice(0,4).map((t, i) => (
                <motion.div
                  key={t.id}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.2, type: 'spring' }}
                  className="absolute"
                  style={{
                    left: `${20 + i * 18}%`,
                    top: `${30 + (i % 2) * 30}%`,
                  }}
                >
                  <div className="relative group cursor-pointer">
                    <div className="w-10 h-10 rounded-full ring-2 ring-neon-blue overflow-hidden"
                      style={{ boxShadow: '0 0 15px rgba(0,212,255,0.5)' }}>
                      <img src={t.avatar} alt="" className="w-full h-full" />
                    </div>
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
                      style={{ background: t.available ? '#10b981' : '#6b7280' }} />
                    {/* Popup on hover */}
                    <div className="absolute bottom-12 left-1/2 -translate-x-1/2 glass rounded-xl p-2 w-36 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10"
                      style={{ border: '1px solid rgba(0,212,255,0.3)' }}>
                      <p className="text-xs font-semibold text-white">{t.name}</p>
                      <p className="text-xs text-gray-500">{t.distance}</p>
                      <p className="text-xs text-neon-blue">{t.price}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
          <div className="absolute bottom-4 right-4 flex flex-col gap-2">
            <button className="w-8 h-8 glass rounded-lg text-white flex items-center justify-center text-sm">+</button>
            <button className="w-8 h-8 glass rounded-lg text-white flex items-center justify-center text-sm">−</button>
          </div>
        </motion.div>
      )}

      {/* Grid View */}
      <div className={`grid gap-4 ${view === 'map' ? 'grid-cols-2 md:grid-cols-4' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
        {filtered.map((tech, i) => (
          <Link key={tech.id} to={`/technician/${tech.id}`}>
            <TechnicianCard tech={tech} index={i} />
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">🔍</div>
          <p className="text-gray-400">No technicians found</p>
          <p className="text-gray-600 text-sm mt-1">Try adjusting your filters</p>
        </div>
      )}
    </div>
  );
}
