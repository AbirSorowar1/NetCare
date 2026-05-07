import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Calendar, Clock, MapPin, CreditCard, CheckCircle } from 'lucide-react';
import { MOCK_TECHNICIANS, SERVICES } from '../utils/mockData';
import { useBookings } from '../hooks/useBookings';
import { useAuth } from '../hooks/useAuth';
import toast from 'react-hot-toast';

const TIMES = ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'];
const DATES = Array.from({ length: 7 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() + i + 1);
  return { 
    date: d.toISOString().split('T')[0],
    day: d.toLocaleDateString('en', { weekday: 'short' }),
    num: d.getDate(),
  };
});

const STEPS = ['Service', 'Technician', 'Schedule', 'Confirm'];

export default function BookingFlow() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addBooking } = useBookings();
  const tech = MOCK_TECHNICIANS.find(t => t.id === id) || MOCK_TECHNICIANS[0];

  const [step, setStep] = useState(0);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const canNext = [
    !!selectedService,
    true,
    !!selectedDate && !!selectedTime,
    !!address,
  ][step];

  const handleNext = () => {
    if (step < 3) setStep(s => s + 1);
  };

  const handleConfirm = async () => {
    if (!user) {
      toast.error('Please login to book a technician');
      navigate('/login');
      return;
    }

    setLoading(true);
    try {
      const bookingData = {
        technicianId: tech.id,
        technicianName: tech.name,
        technicianAvatar: tech.avatar,
        service: selectedService,
        date: selectedDate,
        time: selectedTime,
        address,
        notes,
        amount: tech.price,
      };

      const bookingId = await addBooking(bookingData);
      if (bookingId) {
        setDone(true);
      }
    } catch (error) {
      console.error('Booking failed:', error);
      toast.error('Failed to create booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center max-w-md"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.2), rgba(6,255,212,0.1))', border: '2px solid rgba(16,185,129,0.4)' }}
          >
            <CheckCircle size={44} className="text-green-400" />
          </motion.div>
          <h2 className="text-3xl font-display font-700 text-white mb-2" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>
            Booking Confirmed!
          </h2>
          <p className="text-gray-400 mb-2">{tech.name} is on the way</p>
          <p className="text-sm text-gray-600 mb-6">Expected arrival: {tech.responseTime}</p>
          
          <div className="glass rounded-2xl p-4 mb-6 text-left space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Service</span>
              <span className="text-white">{selectedService}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Date & Time</span>
              <span className="text-white">{selectedDate} · {selectedTime}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Technician</span>
              <span className="text-white">{tech.name}</span>
            </div>
            <div className="flex justify-between text-sm font-semibold pt-2 border-t border-white/5">
              <span className="text-white">Rate</span>
              <span className="gradient-text">{tech.price}</span>
            </div>
          </div>

          <Link to="/dashboard">
            <button className="btn-primary px-6 py-3 rounded-xl text-sm font-semibold ripple">
              <span>View Dashboard</span>
            </button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 max-w-2xl mx-auto">
      {/* Back */}
      <Link to={`/technician/${id}`}>
        <button className="flex items-center gap-2 text-sm text-gray-500 hover:text-white mb-6 transition-colors">
          <ArrowLeft size={16} /> Back to Profile
        </button>
      </Link>

      {/* Progress stepper */}
      <div className="flex items-center mb-8">
        {STEPS.map((s, i) => (
          <div key={s} className="flex-1 flex items-center">
            <div className="flex flex-col items-center">
              <motion.div
                animate={{
                  background: i < step ? 'linear-gradient(135deg, #10b981, #06ffd4)' :
                    i === step ? 'linear-gradient(135deg, #00d4ff, #8b5cf6)' : 'rgba(255,255,255,0.05)',
                  borderColor: i <= step ? '#00d4ff' : 'rgba(255,255,255,0.1)',
                }}
                className="w-9 h-9 rounded-full flex items-center justify-center border-2 text-sm font-semibold"
              >
                {i < step ? <Check size={16} className="text-white" /> : <span className={i === step ? 'text-white' : 'text-gray-600'}>{i + 1}</span>}
              </motion.div>
              <span className={`text-xs mt-1 ${i === step ? 'text-neon-blue' : 'text-gray-600'}`}>{s}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div className="flex-1 h-px mx-2 mt-[-16px]"
                style={{ background: i < step ? 'linear-gradient(90deg, #00d4ff, #8b5cf6)' : 'rgba(255,255,255,0.07)' }} />
            )}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* STEP 0: Service */}
        {step === 0 && (
          <motion.div key="step0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <h2 className="text-2xl font-display font-700 text-white mb-1" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>
              Select a Service
            </h2>
            <p className="text-gray-500 text-sm mb-5">What do you need help with?</p>
            <div className="grid grid-cols-2 gap-3">
              {SERVICES.map((s) => (
                <motion.button
                  key={s.id}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelectedService(s.name)}
                  className="p-4 rounded-2xl text-left transition-all"
                  style={{
                    background: selectedService === s.name ? `${s.color}15` : 'rgba(255,255,255,0.03)',
                    border: selectedService === s.name ? `2px solid ${s.color}` : '1px solid rgba(255,255,255,0.08)',
                    boxShadow: selectedService === s.name ? `0 0 20px ${s.color}20` : 'none',
                  }}
                >
                  <div className="text-2xl mb-2">{s.icon}</div>
                  <div className="text-sm font-medium text-white">{s.name}</div>
                  <div className="text-xs text-gray-500 mt-0.5">Available</div>
                  {selectedService === s.name && (
                    <motion.div layoutId="serviceCheck" className="absolute top-3 right-3">
                      <div className="w-5 h-5 rounded-full flex items-center justify-center"
                        style={{ background: s.color }}>
                        <Check size={11} className="text-dark-900" />
                      </div>
                    </motion.div>
                  )}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* STEP 1: Technician */}
        {step === 1 && (
          <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <h2 className="text-2xl font-display font-700 text-white mb-1" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>
              Your Technician
            </h2>
            <p className="text-gray-500 text-sm mb-5">AI-matched best expert for your service</p>

            <div className="glass rounded-2xl p-5 mb-4"
              style={{ border: '1px solid rgba(0,212,255,0.3)', boxShadow: '0 0 30px rgba(0,212,255,0.08)' }}>
              <div className="flex items-center gap-4">
                <img src={tech.avatar} className="w-16 h-16 rounded-2xl" alt="" />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <h3 className="font-semibold text-white">{tech.name}</h3>
                    <span className="text-xs px-1.5 py-0.5 rounded bg-neon-blue/10 text-neon-blue border border-neon-blue/20">AI Pick</span>
                  </div>
                  <p className="text-xs text-gray-500 mb-1">{tech.specialty}</p>
                  <div className="flex items-center gap-3 text-xs text-gray-600">
                    <span>⭐ {tech.rating}</span>
                    <span>📍 {tech.distance}</span>
                    <span>⚡ {tech.responseTime}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-white">{tech.price}</div>
                  <div className={`text-xs ${tech.available ? 'text-green-400' : 'text-gray-500'}`}>
                    {tech.available ? '● Available' : '● Busy'}
                  </div>
                </div>
              </div>
            </div>

            <p className="text-xs text-gray-600 text-center">
              Don't like this match? <Link to="/find" className="text-neon-blue hover:underline">Browse all technicians →</Link>
            </p>
          </motion.div>
        )}

        {/* STEP 2: Schedule */}
        {step === 2 && (
          <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <h2 className="text-2xl font-display font-700 text-white mb-1" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>
              Choose Schedule
            </h2>
            <p className="text-gray-500 text-sm mb-5">Select your preferred date and time</p>

            <h4 className="text-xs text-gray-500 mb-2 uppercase tracking-wide">Date</h4>
            <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
              {DATES.map((d) => (
                <motion.button
                  key={d.date}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedDate(d.date)}
                  className="flex-shrink-0 flex flex-col items-center px-4 py-3 rounded-xl transition-all"
                  style={selectedDate === d.date ? {
                    background: 'linear-gradient(135deg, rgba(0,212,255,0.2), rgba(139,92,246,0.1))',
                    border: '2px solid #00d4ff',
                    color: 'white',
                  } : {
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: '#6b7280',
                  }}
                >
                  <span className="text-xs">{d.day}</span>
                  <span className="text-lg font-bold">{d.num}</span>
                </motion.button>
              ))}
            </div>

            <h4 className="text-xs text-gray-500 mb-2 uppercase tracking-wide">Time Slot</h4>
            <div className="grid grid-cols-4 gap-2">
              {TIMES.map((t) => (
                <motion.button
                  key={t}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedTime(t)}
                  className="py-2 rounded-xl text-xs text-center transition-all"
                  style={selectedTime === t ? {
                    background: 'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(0,212,255,0.1))',
                    border: '2px solid #8b5cf6',
                    color: 'white',
                  } : {
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: '#6b7280',
                  }}
                >
                  {t}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* STEP 3: Confirm */}
        {step === 3 && (
          <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <h2 className="text-2xl font-display font-700 text-white mb-1" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>
              Confirm Booking
            </h2>
            <p className="text-gray-500 text-sm mb-5">Review and confirm your booking</p>

            <div className="space-y-3 mb-5">
              <div className="glass rounded-xl p-4 space-y-2">
                {[
                  { label: 'Service', val: selectedService, icon: '🔧' },
                  { label: 'Technician', val: tech.name, icon: '👤' },
                  { label: 'Date', val: selectedDate, icon: '📅' },
                  { label: 'Time', val: selectedTime, icon: '🕐' },
                ].map(item => (
                  <div key={item.label} className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">{item.icon} {item.label}</span>
                    <span className="text-white font-medium">{item.val}</span>
                  </div>
                ))}
                <div className="pt-2 border-t border-white/5 flex items-center justify-between text-sm font-semibold">
                  <span className="text-gray-400">Rate</span>
                  <span className="gradient-text text-base">{tech.price}</span>
                </div>
              </div>

              <div>
                <label className="text-xs text-gray-500 mb-1.5 block">Your Address *</label>
                <input
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                  placeholder="Enter full address..."
                  className="w-full bg-dark-700 text-sm text-white rounded-xl px-4 py-3 border border-white/10 outline-none input-neon placeholder-gray-600"
                />
              </div>

              <div>
                <label className="text-xs text-gray-500 mb-1.5 block">Notes (optional)</label>
                <textarea
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  placeholder="Describe your issue..."
                  rows={3}
                  className="w-full bg-dark-700 text-sm text-white rounded-xl px-4 py-3 border border-white/10 outline-none input-neon placeholder-gray-600 resize-none"
                />
              </div>
            </div>

            <p className="text-xs text-gray-600 text-center mb-4">
              By confirming, you agree to our Terms & Service Policy
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex justify-between mt-8">
        <button
          onClick={() => setStep(s => s - 1)}
          disabled={step === 0}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm text-gray-500 hover:text-white transition-colors disabled:opacity-30"
        >
          <ArrowLeft size={16} /> Back
        </button>

        {step < 3 ? (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleNext}
            disabled={!canNext}
            className="btn-primary flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold ripple disabled:opacity-40"
          >
            <span>Continue <ArrowRight size={15} /></span>
          </motion.button>
        ) : (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleConfirm}
            disabled={!canNext || loading}
            className="btn-primary flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold ripple disabled:opacity-40"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Confirming...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Check size={15} /> Confirm Booking
              </span>
            )}
          </motion.button>
        )}
      </div>
    </div>
  );
}
