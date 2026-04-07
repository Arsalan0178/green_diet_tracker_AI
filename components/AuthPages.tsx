
import React, { useState, useEffect } from 'react';
import { MockDatabase } from '../services/mockDatabase';
import { User } from '../types';

interface AuthPagesProps {
  onSuccess: (user: User) => void;
}

const AuthPages: React.FC<AuthPagesProps> = ({ onSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    phone: '',
    password: '',
    dietPreference: 'Vegetarian'
  });
  const [usernameStatus, setUsernameStatus] = useState<'idle' | 'checking' | 'valid' | 'invalid'>('idle');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isLogin) return;
    const verify = async () => {
      if (formData.username.length < 3) {
        setUsernameStatus('idle');
        return;
      }
      setUsernameStatus('checking');
      const ok = await MockDatabase.verifyUsername(formData.username);
      setUsernameStatus(ok ? 'valid' : 'invalid');
    };
    const timer = setTimeout(verify, 500);
    return () => clearTimeout(timer);
  }, [formData.username, isLogin]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const user = await MockDatabase.login(formData.username, formData.password);
    if (user) {
      onSuccess(user);
    } else {
      setError('Invalid credentials or user not registered.');
    }
    setLoading(false);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      username: formData.username,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
    };
    const registered = await MockDatabase.register(newUser);
    onSuccess(registered);
    setLoading(false);
  };

  return (
    <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl shadow-emerald-100 border border-slate-100 p-10 overflow-hidden relative">
      <div className="text-center mb-8">
        <div className="w-16 h-16 green-gradient rounded-2xl flex items-center justify-center text-white font-bold text-3xl mx-auto mb-4 shadow-lg">G</div>
        <h2 className="text-2xl font-bold text-slate-900">{isLogin ? 'Welcome Back' : 'Join GreenDiet'}</h2>
        <p className="text-slate-500 text-sm mt-1">{isLogin ? 'Continue your health journey' : 'Start your eco-friendly tracking'}</p>
      </div>

      {error && <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-xl text-sm font-medium">{error}</div>}

      {isLogin ? (
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Username</label>
            <input
              type="text"
              required
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
              value={formData.username}
              onChange={e => setFormData({...formData, username: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Password</label>
            <input
              type="password"
              required
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
              value={formData.password}
              onChange={e => setFormData({...formData, password: e.target.value})}
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-xl shadow-emerald-200 hover:bg-emerald-700 transition-all flex items-center justify-center gap-2"
          >
            {loading ? <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" /> : 'Sign In'}
          </button>
        </form>
      ) : (
        <form onSubmit={handleRegister} className="space-y-4">
          {step === 1 && (
            <div className="space-y-4 animate-fadeIn">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Unique Username</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                    value={formData.username}
                    onChange={e => setFormData({...formData, username: e.target.value})}
                  />
                  <div className="absolute right-3 top-3">
                    {usernameStatus === 'checking' && <div className="animate-spin rounded-full h-5 w-5 border-2 border-emerald-500 border-t-transparent" />}
                    {usernameStatus === 'valid' && <span className="text-emerald-500 font-bold">✓</span>}
                    {usernameStatus === 'invalid' && <span className="text-red-500 font-bold">✗</span>}
                  </div>
                </div>
              </div>
              <button 
                type="button"
                disabled={usernameStatus !== 'valid'}
                onClick={() => setStep(2)}
                className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-lg disabled:opacity-50"
              >
                Continue
              </button>
            </div>
          )}
          {step === 2 && (
            <div className="space-y-4 animate-fadeIn">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Gmail / Email</label>
                <input
                  type="email"
                  required
                  placeholder="name@gmail.com"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Phone Number</label>
                <input
                  type="tel"
                  required
                  placeholder="+1 (555) 000-0000"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Create Password</label>
                <input
                  type="password"
                  required
                  placeholder="At least 6 characters"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                  value={formData.password}
                  onChange={e => setFormData({...formData, password: e.target.value})}
                />
              </div>
              <div className="flex gap-4">
                <button type="button" onClick={() => setStep(1)} className="flex-1 py-3 text-slate-500 font-bold">Back</button>
                <button 
                  type="submit" 
                  disabled={loading || formData.password.length < 6}
                  className="flex-1 py-3 bg-emerald-600 text-white rounded-xl font-bold shadow-lg disabled:opacity-50"
                >
                  {loading ? 'Registering...' : 'Register'}
                </button>
              </div>
            </div>
          )}
        </form>
      )}

      <div className="mt-8 pt-6 border-t border-slate-100 text-center">
        <button 
          onClick={() => { setIsLogin(!isLogin); setError(''); setStep(1); }}
          className="text-sm font-semibold text-emerald-600 hover:text-emerald-700"
        >
          {isLogin ? "Don't have an account? Create one" : "Already have an account? Sign in"}
        </button>
      </div>
    </div>
  );
};

export default AuthPages;
