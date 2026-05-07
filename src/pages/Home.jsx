import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Wifi, Shield, Zap, MapPin, Star, ArrowRight, Play, CheckCircle, Users, Clock, Award } from 'lucide-react';
import ParticleBackground from '../components/ui/ParticleBackground';
import TechnicianCard from '../components/ui/TechnicianCard';
import { MOCK_TECHNICIANS, SERVICES } from '../utils/mockData';

const TYPING_WORDS = ['Network Issues', 'WiFi Problems', 'Fiber Setup', 'Smart Home', 'ISP Troubles'];

const STATS = [
  { label: 'Expert Technicians', value: '1,200+', icon: Users, color: '#00d4ff' },
  { label: 'Avg. Response Time', value: '< 20min', icon: Clock, color: '#8b5cf6' },
  { label: 'Jobs Completed', value: '50,000+', icon: CheckCircle, color: '#06ffd4' },
  { label: 'Satisfaction Rate', value: '98.4%', icon: Award, color: '#f59e0b' },
];

const FEATURES = [
  {
    icon: '🧠',
    title: 'AI-Powered Matching',
    desc: 'Our smart algorithm analyzes your location, problem type, and past experience to recommend the perfect technician.',
    color: '#00d4ff',
  },
  {
    icon: '🗺️',
    title: 'Live Map Tracking',
    desc: 'See technicians near you on an interactive map. Track their arrival in real-time.',
    color: '#8b5cf6',
  },
  {
    icon: '⚡',
    title: 'Instant Booking',
    desc: 'Book a verified expert in under 60 seconds. Multi-step flow with smart time scheduling.',
    color: '#06ffd4',
  },
  {
    icon: '💬',
    title: 'In-App Chat',
    desc: 'Communicate directly with your technician before, during, and after service.',
    color: '#ff006e',
  },
  {
    icon: '🔐',
    title: 'Verified Experts',
    desc: 'Every technician is background-checked, certified, and reviewed by real customers.',
    color: '#f59e0b',
  },
  {
    icon: '📊',
    title: 'Smart Dashboard',
    desc: 'Track all bookings, spending, and favorite technicians from your personal dashboard.',
    color: '#10b981',
  },
];

export default function Home() {
  const [typingIndex, setTypingIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const word = TYPING_WORDS[typingIndex];
    let timeout;

    if (!isDeleting) {
      if (displayText.length < word.length) {
        timeout = setTimeout(() => setDisplayText(word.slice(0, displayText.length + 1)), 80);
      } else {
        timeout = setTimeout(() => setIsDeleting(true), 2000);
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => setDisplayText(displayText.slice(0, -1)), 40);
      } else {
        setIsDeleting(false);
        setTypingIndex((typingIndex + 1) % TYPING_WORDS.length);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, typingIndex]);

  const aiPicks = MOCK_TECHNICIANS.filter(t => t.available).slice(0, 3);

  return (
    <div className="aurora-bg">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <ParticleBackground count={80} color="#00d4ff" opacity={0.5} />
        
        {/* Grid overlay */}
        <div className="absolute inset-0 cyber-grid-bg opacity-30" />

        {/* Radial glow orbs */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ background: 'radial-gradient(circle, #8b5cf6, transparent)' }} />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full blur-3xl opacity-15"
          style={{ background: 'radial-gradient(circle, #00d4ff, transparent)' }} />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 text-xs font-medium"
                style={{ background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.3)', color: '#00d4ff' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-neon-blue animate-pulse" />
                AI-Powered Network Marketplace · Bangladesh's #1
              </motion.div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-800 leading-none mb-4"
                style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>
                Fix Your<br />
                <span className="gradient-text">
                  {displayText}
                  <span className="typing-cursor" />
                </span>
              </h1>

              <p className="text-gray-400 text-lg mb-8 max-w-lg leading-relaxed">
                Connect with certified network experts near you. AI-matched, live-tracked, instantly booked.
                Professional service at your doorstep.
              </p>

              {/* Search bar */}
              <div className="flex gap-2 mb-8 p-1.5 rounded-2xl glass neon-border">
                <div className="flex-1 flex items-center gap-2 px-3">
                  <MapPin size={16} style={{ color: '#00d4ff' }} />
                  <input
                    className="bg-transparent text-sm text-white placeholder-gray-500 outline-none w-full"
                    placeholder="Enter your location..."
                  />
                </div>
                <Link to="/find">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="btn-primary px-6 py-3 rounded-xl text-sm font-semibold ripple"
                  >
                    <span className="flex items-center gap-2">
                      Find Technician <ArrowRight size={15} />
                    </span>
                  </motion.button>
                </Link>
              </div>

              {/* Quick links */}
              <div className="flex flex-wrap gap-2">
                {SERVICES.slice(0, 4).map((s) => (
                  <Link key={s.id} to="/find">
                    <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full glass text-xs text-gray-400 hover:text-white transition-colors cursor-pointer border border-white/5 hover:border-white/20">
                      {s.icon} {s.name}
                    </span>
                  </Link>
                ))}
              </div>
            </motion.div>

            {/* Right — floating cards */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
              className="relative h-[480px] hidden lg:block"
            >
              {/* Main floating card */}
              <motion.div
                className="absolute top-8 left-4 right-4 glass rounded-2xl p-4 float-1"
                style={{ border: '1px solid rgba(0,212,255,0.2)', boxShadow: '0 0 40px rgba(0,212,255,0.08)' }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=sumaiya&backgroundColor=ffd5dc"
                    className="w-10 h-10 rounded-xl" alt="" />
                  <div>
                    <p className="text-sm font-semibold text-white">Sumaiya Akter</p>
                    <p className="text-xs text-gray-500">WiFi Mesh Expert · 0.5 km away</p>
                  </div>
                  <div className="ml-auto flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-500/10 border border-green-500/30">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-xs text-green-400">Live</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Star size={12} className="star-filled" fill="#fbbf24" />
                  <span className="text-white font-semibold">4.95</span>
                  <span>312 reviews · 445 jobs done</span>
                </div>
              </motion.div>

              {/* Floating icons */}
              <motion.div
                className="absolute top-36 -right-4 w-14 h-14 rounded-2xl flex items-center justify-center text-2xl float-2 glass"
                style={{ border: '1px solid rgba(0,212,255,0.3)', boxShadow: '0 0 20px rgba(0,212,255,0.2)' }}
              >
                📶
              </motion.div>
              <motion.div
                className="absolute top-60 -left-4 w-12 h-12 rounded-2xl flex items-center justify-center text-xl float-3 glass"
                style={{ border: '1px solid rgba(139,92,246,0.3)' }}
              >
                🔌
              </motion.div>
              <motion.div
                className="absolute bottom-36 -right-2 w-12 h-12 rounded-2xl flex items-center justify-center text-xl float-1 glass"
                style={{ border: '1px solid rgba(6,255,212,0.3)' }}
              >
                🔧
              </motion.div>

              {/* Stats cards */}
              <motion.div
                className="absolute bottom-24 left-0 right-0 mx-4 grid grid-cols-2 gap-2"
              >
                {[
                  { val: '< 10 min', label: 'Avg. Dispatch', icon: '⚡' },
                  { val: '234 Active', label: 'Bookings Now', icon: '📋' },
                ].map((s) => (
                  <div key={s.label} className="glass rounded-xl p-3 float-2"
                    style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
                    <div className="text-xl mb-1">{s.icon}</div>
                    <div className="text-sm font-bold text-white">{s.val}</div>
                    <div className="text-xs text-gray-500">{s.label}</div>
                  </div>
                ))}
              </motion.div>

              {/* Booking confirmation popup */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1.2, type: 'spring' }}
                className="absolute bottom-4 left-4 right-4 glass rounded-xl p-3 flex items-center gap-3"
                style={{ border: '1px solid rgba(16,185,129,0.3)', background: 'rgba(16,185,129,0.05)' }}
              >
                <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                  <CheckCircle size={16} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-white">Booking Confirmed!</p>
                  <p className="text-xs text-gray-500">Arif Rahman · ETA 12 min</p>
                </div>
                <div className="ml-auto text-xs text-green-400 font-mono">🟢 On Way</div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-neon-blue/50 to-transparent" />
        </motion.div>
      </section>

      {/* STATS BAR */}
      <section className="border-y border-white/5 py-8 glass">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: `${s.color}15`, border: `1px solid ${s.color}30` }}>
                  <Icon size={18} style={{ color: s.color }} />
                </div>
                <div>
                  <div className="text-xl font-display font-700 text-white" style={{ fontFamily: 'Syne, sans-serif' }}>{s.value}</div>
                  <div className="text-xs text-gray-500">{s.label}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* AI RECOMMENDED */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded-lg flex items-center justify-center text-sm"
                style={{ background: 'rgba(0,212,255,0.15)', border: '1px solid rgba(0,212,255,0.3)' }}>
                🧠
              </div>
              <span className="text-xs font-mono" style={{ color: '#00d4ff' }}>AI RECOMMENDED</span>
            </div>
            <h2 className="text-3xl font-display font-700 text-white" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>
              Best Matches Near You
            </h2>
            <p className="text-gray-500 text-sm mt-1">Based on your location, ratings & availability</p>
          </div>
          <Link to="/find">
            <button className="neon-btn px-4 py-2 rounded-xl text-sm text-neon-blue flex items-center gap-2">
              View All <ArrowRight size={14} />
            </button>
          </Link>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {aiPicks.map((tech, i) => (
            <Link key={tech.id} to={`/technician/${tech.id}`}>
              <TechnicianCard tech={tech} index={i} featured={i === 0} />
            </Link>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <span className="text-xs font-mono text-purple-400 tracking-widest uppercase">Services</span>
          <h2 className="text-4xl font-display font-700 text-white mt-2" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>
            Everything Network
          </h2>
          <p className="text-gray-500 mt-2">From home WiFi to enterprise solutions</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -4, scale: 1.03 }}
              transition={{ delay: i * 0.06 }}
              className="glass rounded-2xl p-4 text-center cursor-pointer glass-hover"
            >
              <div className="text-3xl mb-2">{s.icon}</div>
              <p className="text-xs font-medium text-gray-300">{s.name}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase">Why NetCare</span>
          <h2 className="text-4xl font-display font-700 text-white mt-2" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>
            Built for the Future
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3 }}
              transition={{ delay: i * 0.08 }}
              className="glass rounded-2xl p-5 glass-hover"
            >
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-semibold text-white mb-1.5">{f.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="relative rounded-3xl overflow-hidden p-12 text-center"
          style={{
            background: 'linear-gradient(135deg, rgba(0,212,255,0.1) 0%, rgba(139,92,246,0.1) 50%, rgba(6,255,212,0.05) 100%)',
            border: '1px solid rgba(0,212,255,0.2)',
          }}
        >
          <ParticleBackground count={30} color="#8b5cf6" opacity={0.3} />
          <div className="relative z-10">
            <h2 className="text-5xl font-display font-800 text-white mb-4" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>
              Ready to Fix Your<br /><span className="gradient-text">Network Today?</span>
            </h2>
            <p className="text-gray-400 mb-8 max-w-md mx-auto">
              Join 50,000+ customers who trust NetCare Finder for instant, professional network services.
            </p>
            <Link to="/find">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="btn-primary px-8 py-4 rounded-2xl text-base font-semibold inline-flex items-center gap-3 ripple"
              >
                <span>Find Technician Now</span>
                <ArrowRight size={18} />
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
