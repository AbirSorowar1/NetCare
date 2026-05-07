import { motion } from 'framer-motion';
import ParticleBackground from '../components/ui/ParticleBackground';

const TEAM = [
  { name: 'Rafiq Ahmed', role: 'CEO & Founder', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=rafiq&backgroundColor=b6e3f4' },
  { name: 'Nasrin Akter', role: 'CTO', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=nasrin&backgroundColor=d1d4f9' },
  { name: 'Imran Hossain', role: 'Head of Design', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=imran&backgroundColor=c0aede' },
  { name: 'Samira Khan', role: 'VP Operations', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=samira&backgroundColor=ffd5dc' },
];

const MILESTONES = [
  { year: '2021', title: 'Founded in Dhaka', desc: 'Started with 10 technicians and a vision.' },
  { year: '2022', title: 'Series A Funding', desc: '৳5 Crore raised to expand nationwide.' },
  { year: '2023', title: '10,000 Users', desc: 'Crossed milestone with 98% satisfaction.' },
  { year: '2024', title: 'AI Integration', desc: 'Launched smart matching algorithm.' },
];

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative py-24 overflow-hidden text-center px-6">
        <ParticleBackground count={40} color="#8b5cf6" opacity={0.3} />
        <div className="absolute inset-0 cyber-grid-bg opacity-20" />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 max-w-2xl mx-auto">
          <span className="text-xs font-mono text-purple-400 tracking-widest uppercase">About NetCare</span>
          <h1 className="text-5xl font-display font-800 text-white mt-3 mb-4" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>
            Built to Fix<br /><span className="gradient-text">Bangladesh's Network</span>
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed">
            NetCare Finder connects people with verified network technicians. 
            We believe everyone deserves fast, reliable, and affordable internet service.
          </p>
        </motion.div>
      </div>

      {/* Mission */}
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-4 mb-16">
          {[
            { icon: '🎯', title: 'Our Mission', text: 'Make professional network services accessible to every household and business in Bangladesh.' },
            { icon: '👁️', title: 'Our Vision', text: 'A connected Bangladesh where network issues are resolved in minutes, not days.' },
            { icon: '💎', title: 'Our Values', text: 'Trust, transparency, and excellence in every service interaction.' },
          ].map((v, i) => (
            <motion.div key={v.title}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-5 text-center">
              <div className="text-4xl mb-3">{v.icon}</div>
              <h3 className="font-semibold text-white mb-1.5">{v.title}</h3>
              <p className="text-sm text-gray-500">{v.text}</p>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <h2 className="text-2xl font-display font-700 text-white text-center mb-8" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>
          Our Journey
        </h2>
        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-neon-blue to-transparent" />
          <div className="space-y-8">
            {MILESTONES.map((m, i) => (
              <motion.div key={m.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className={`flex items-center gap-6 ${i % 2 === 0 ? 'flex-row-reverse' : ''} relative`}>
                <div className="flex-1" />
                <div className="w-10 h-10 rounded-full flex items-center justify-center z-10 flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, #00d4ff, #8b5cf6)', boxShadow: '0 0 15px rgba(0,212,255,0.4)' }}>
                  <span className="text-xs font-bold text-white">{i + 1}</span>
                </div>
                <div className="flex-1 glass rounded-xl p-4">
                  <div className="text-xs font-mono text-neon-blue mb-0.5">{m.year}</div>
                  <h4 className="font-semibold text-white text-sm mb-1">{m.title}</h4>
                  <p className="text-xs text-gray-500">{m.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Team */}
        <h2 className="text-2xl font-display font-700 text-white text-center mt-16 mb-8" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>
          Meet the Team
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {TEAM.map((member, i) => (
            <motion.div key={member.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -4 }}
              transition={{ delay: i * 0.08 }}
              className="glass rounded-2xl p-4 text-center">
              <img src={member.avatar} className="w-14 h-14 rounded-xl mx-auto mb-3 ring-2 ring-neon-blue/20" alt="" />
              <h4 className="font-semibold text-white text-sm">{member.name}</h4>
              <p className="text-xs text-gray-500 mt-0.5">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
