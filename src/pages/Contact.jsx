import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    toast.success('Message sent! We\'ll reply within 24h 🎉');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen p-6 max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
        <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase">Get In Touch</span>
        <h1 className="text-4xl font-display font-700 text-white mt-2 mb-2" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>
          We're Here to <span className="gradient-text">Help</span>
        </h1>
        <p className="text-gray-500">Have questions? Reach out to our team anytime.</p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Contact info */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          {[
            { icon: Mail, label: 'Email', val: 'hello@netcare.app', color: '#00d4ff' },
            { icon: Phone, label: 'Phone', val: '+880 1700-000000', color: '#8b5cf6' },
            { icon: MapPin, label: 'Office', val: 'Gulshan, Dhaka 1212', color: '#06ffd4' },
            { icon: MessageCircle, label: 'Live Chat', val: 'Available 9AM–9PM', color: '#f59e0b' },
          ].map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.label} className="glass rounded-2xl p-4 flex items-center gap-3 glass-hover">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: `${c.color}15`, border: `1px solid ${c.color}30` }}>
                  <Icon size={18} style={{ color: c.color }} />
                </div>
                <div>
                  <p className="text-xs text-gray-500">{c.label}</p>
                  <p className="text-sm font-medium text-white">{c.val}</p>
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          onSubmit={handleSubmit}
          className="md:col-span-2 glass rounded-2xl p-6 space-y-4"
          style={{ border: '1px solid rgba(0,212,255,0.15)' }}
        >
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-gray-500 mb-1.5 block">Name</label>
              <input value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                placeholder="Your name"
                className="w-full bg-dark-700 text-sm text-white rounded-xl px-4 py-3 border border-white/10 outline-none input-neon placeholder-gray-600" />
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1.5 block">Email</label>
              <input value={form.email} onChange={e => setForm({...form, email: e.target.value})}
                placeholder="your@email.com" type="email"
                className="w-full bg-dark-700 text-sm text-white rounded-xl px-4 py-3 border border-white/10 outline-none input-neon placeholder-gray-600" />
            </div>
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1.5 block">Subject</label>
            <input value={form.subject} onChange={e => setForm({...form, subject: e.target.value})}
              placeholder="How can we help?"
              className="w-full bg-dark-700 text-sm text-white rounded-xl px-4 py-3 border border-white/10 outline-none input-neon placeholder-gray-600" />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1.5 block">Message</label>
            <textarea value={form.message} onChange={e => setForm({...form, message: e.target.value})}
              placeholder="Describe your issue or question..."
              rows={5}
              className="w-full bg-dark-700 text-sm text-white rounded-xl px-4 py-3 border border-white/10 outline-none input-neon placeholder-gray-600 resize-none" />
          </div>
          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="btn-primary w-full py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 ripple"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <span className="flex items-center gap-2">
                <Send size={16} /> Send Message
              </span>
            )}
          </motion.button>
        </motion.form>
      </div>
    </div>
  );
}
