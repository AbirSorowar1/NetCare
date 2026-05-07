import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, Eye, EyeOff, Wifi, ArrowRight, Chrome } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import ParticleBackground from '../components/ui/ParticleBackground';
import toast from 'react-hot-toast';

export default function LoginRegister() {
  const [mode, setMode] = useState('login');
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login, register, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === 'login') {
        await login(form.email, form.password);
        toast.success('Welcome back! 🎉');
      } else {
        await register(form.email, form.password, form.name);
        toast.success('Account created! 🚀');
      }
      navigate('/');
    } catch (err) {
      toast.error('Something went wrong. Try again.');
    }
    setLoading(false);
  };

  const handleGoogle = async () => {
    try {
      await loginWithGoogle();
      toast.success('Signed in with Google! 🎉');
      navigate('/');
    } catch (err) {
      toast.error('Google sign-in failed');
    }
  };

  return (
    <div className="min-h-screen flex overflow-hidden" style={{ background: '#020510' }}>
      {/* Left panel - visual */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden items-center justify-center p-12"
        style={{ background: 'linear-gradient(135deg, #020510 0%, #050d1a 100%)' }}>
        <ParticleBackground count={60} color="#8b5cf6" opacity={0.5} />
        <div className="absolute inset-0 cyber-grid-bg opacity-20" />
        
        {/* Glow orbs */}
        <div className="absolute top-1/3 left-1/3 w-64 h-64 rounded-full blur-3xl opacity-20"
          style={{ background: 'radial-gradient(circle, #00d4ff, transparent)' }} />
        <div className="absolute bottom-1/3 right-1/4 w-48 h-48 rounded-full blur-3xl opacity-15"
          style={{ background: 'radial-gradient(circle, #8b5cf6, transparent)' }} />

        <div className="relative z-10 text-center max-w-sm">
          {/* Logo */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
            className="w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-8 float-1"
            style={{
              background: 'linear-gradient(135deg, rgba(0,212,255,0.2), rgba(139,92,246,0.2))',
              border: '1px solid rgba(0,212,255,0.4)',
              boxShadow: '0 0 40px rgba(0,212,255,0.2)',
            }}
          >
            <Wifi size={38} style={{ color: '#00d4ff' }} />
          </motion.div>

          <h2 className="text-4xl font-display font-800 text-white mb-3" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>
            <span className="gradient-text">NetCare</span> Finder
          </h2>
          <p className="text-gray-400 text-base leading-relaxed mb-8">
            AI-powered network service marketplace. Connect with certified experts near you.
          </p>

          {/* Feature pills */}
          <div className="flex flex-wrap gap-2 justify-center">
            {['AI Matching', 'Live Tracking', 'Verified Experts', '24/7 Support'].map((f) => (
              <span key={f} className="text-xs px-3 py-1.5 rounded-full"
                style={{ background: 'rgba(0,212,255,0.08)', border: '1px solid rgba(0,212,255,0.2)', color: '#9ca3af' }}>
                {f}
              </span>
            ))}
          </div>

          {/* Floating cards */}
          <div className="mt-10 space-y-3">
            {[
              { name: 'Arif Rahman', action: 'Booked Fiber Setup', time: '2m ago', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=arif&backgroundColor=b6e3f4' },
              { name: 'Sumaiya Akter', action: 'Completed WiFi Mesh', time: '5m ago', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sumaiya&backgroundColor=ffd5dc' },
            ].map((a, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.3 }}
                className="flex items-center gap-3 glass rounded-xl p-3 text-left"
                style={{ border: '1px solid rgba(255,255,255,0.06)' }}
              >
                <img src={a.avatar} className="w-8 h-8 rounded-xl" alt="" />
                <div className="flex-1">
                  <p className="text-xs font-medium text-white">{a.name}</p>
                  <p className="text-xs text-gray-600">{a.action}</p>
                </div>
                <span className="text-xs text-gray-600">{a.time}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel - form */}
      <div className="flex-1 flex items-center justify-center p-6 relative"
        style={{ background: 'rgba(5,13,26,0.98)' }}>
        <ParticleBackground count={30} color="#00d4ff" opacity={0.3} />

        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-sm relative z-10"
        >
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 justify-center mb-8">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #00d4ff, #8b5cf6)' }}>
              <Wifi size={18} className="text-white" />
            </div>
            <span className="text-xl font-display font-700 gradient-text" style={{ fontFamily: 'Syne, sans-serif' }}>NetCare</span>
          </div>

          {/* Mode tabs */}
          <div className="flex gap-1 p-1 glass rounded-2xl mb-6">
            {['login', 'register'].map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className="flex-1 py-2.5 rounded-xl text-sm font-medium transition-all capitalize"
                style={mode === m ? {
                  background: 'linear-gradient(135deg, rgba(0,212,255,0.15), rgba(139,92,246,0.15))',
                  color: 'white',
                  border: '1px solid rgba(0,212,255,0.3)',
                } : { color: '#6b7280' }}
              >
                {m === 'login' ? 'Sign In' : 'Sign Up'}
              </button>
            ))}
          </div>

          <h2 className="text-2xl font-display font-700 text-white mb-1" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>
            {mode === 'login' ? 'Welcome back 👋' : 'Create account 🚀'}
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            {mode === 'login' ? 'Sign in to your NetCare account' : 'Join 50,000+ users today'}
          </p>

          <form onSubmit={handleSubmit} className="space-y-3">
            <AnimatePresence>
              {mode === 'register' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <InputField
                    icon={User}
                    placeholder="Full Name"
                    value={form.name}
                    onChange={v => setForm({ ...form, name: v })}
                    type="text"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <InputField
              icon={Mail}
              placeholder="Email address"
              value={form.email}
              onChange={v => setForm({ ...form, email: v })}
              type="email"
            />

            <div className="relative">
              <InputField
                icon={Lock}
                placeholder="Password"
                value={form.password}
                onChange={v => setForm({ ...form, password: v })}
                type={showPass ? 'text' : 'password'}
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
              >
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            {mode === 'login' && (
              <div className="text-right">
                <a href="#" className="text-xs text-neon-blue hover:underline">Forgot password?</a>
              </div>
            )}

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
                  {mode === 'login' ? 'Sign In' : 'Create Account'}
                  <ArrowRight size={16} />
                </span>
              )}
            </motion.button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-4">
            <div className="flex-1 h-px bg-white/5" />
            <span className="text-xs text-gray-600">or continue with</span>
            <div className="flex-1 h-px bg-white/5" />
          </div>

          {/* Google btn */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleGoogle}
            className="w-full py-3 rounded-xl flex items-center justify-center gap-2 text-sm font-medium text-gray-300 transition-all"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            <svg width="18" height="18" viewBox="0 0 48 48">
              <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/>
              <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/>
              <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/>
              <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/>
            </svg>
            Continue with Google
          </motion.button>

          {/* Demo hint */}
          <div className="mt-4 p-3 rounded-xl text-center"
            style={{ background: 'rgba(0,212,255,0.05)', border: '1px solid rgba(0,212,255,0.15)' }}>
            <p className="text-xs text-gray-500">Demo: use any email to sign in</p>
            <p className="text-xs text-gray-600 mt-0.5">Use <span className="text-neon-blue font-mono">admin@netcare.app</span> for admin access</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function InputField({ icon: Icon, placeholder, value, onChange, type }) {
  const [focused, setFocused] = useState(false);
  
  return (
    <div className={`flex items-center gap-2.5 px-4 py-3 rounded-xl transition-all ${focused ? 'neon-border' : ''}`}
      style={{
        background: 'rgba(255,255,255,0.04)',
        border: focused ? '1px solid rgba(0,212,255,0.5)' : '1px solid rgba(255,255,255,0.08)',
        boxShadow: focused ? '0 0 20px rgba(0,212,255,0.1)' : 'none',
      }}>
      <Icon size={16} style={{ color: focused ? '#00d4ff' : '#4b5563' }} />
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="flex-1 bg-transparent text-sm text-white placeholder-gray-600 outline-none"
        autoComplete="off"
      />
    </div>
  );
}
