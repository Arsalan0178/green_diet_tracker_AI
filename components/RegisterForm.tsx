
import React, { useState, useEffect } from 'react';
import { MockDatabase } from '../services/mockDatabase';
import { User } from '../types';

interface RegisterFormProps {
  onSuccess: (user: User) => void;
}

const RegisterForm: React.FC<RegisterFormProps> = ({ onSuccess }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    phone: '',
    password: '',
    dietPreference: 'Vegetarian',
    goals: [] as string[]
  });
  const [usernameStatus, setUsernameStatus] = useState<'idle' | 'checking' | 'valid' | 'invalid'>('idle');
  const [error, setError] = useState('');

  useEffect(() => {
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
  }, [formData.username]);

  const handleNext = () => {
    if (step === 1 && usernameStatus !== 'valid') return;
    setStep(step + 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      username: formData.username,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
    };
    const registered = await MockDatabase.register(newUser);
    onSuccess(registered);
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-3xl shadow-xl shadow-slate-200 border border-slate-100 p-8">
      <h2 className="text-2xl font-bold mb-6">Create your account</h2>
      
      <div className="flex gap-2 mb-8">
        {[1, 2, 3].map(i => (
          <div key={i} className={`h-1.5 flex-1 rounded-full ${step >= i ? 'bg-emerald-500' : 'bg-slate-200'}`} />
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-1">Unique Username</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                  value={formData.username}
                  onChange={e => setFormData({...formData, username: e.target.value})}
                />
                <div className="absolute right-3 top-3.5">
                  {usernameStatus === 'checking' && <div className="animate-spin rounded-full h-5 w-5 border-2 border-emerald-500 border-t-transparent" />}
                  {usernameStatus === 'valid' && <span className="text-emerald-500">✓</span>}
                  {usernameStatus === 'invalid' && <span className="text-red-500">✗</span>}
                </div>
              </div>
            </div>
            <button 
              type="button"
              disabled={usernameStatus !== 'valid'}
              onClick={handleNext}
              className="w-full py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 disabled:opacity-50"
            >
              Continue
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-1">Email (Gmail verification style)</label>
              <input
                type="email"
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Phone Number</label>
              <input
                type="tel"
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
              />
            </div>
            <div className="flex gap-4">
              <button type="button" onClick={() => setStep(1)} className="flex-1 py-3 text-slate-600 font-bold">Back</button>
              <button type="button" onClick={handleNext} className="flex-1 py-3 bg-emerald-600 text-white rounded-xl font-bold">Next</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-1">Create Password</label>
              <input
                type="password"
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Diet Preference</label>
              <select 
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                value={formData.dietPreference}
                onChange={e => setFormData({...formData, dietPreference: e.target.value})}
              >
                <option>Vegan</option>
                <option>Vegetarian</option>
                <option>Pescatarian</option>
                <option>Keto Green</option>
              </select>
            </div>
            <div className="flex gap-4">
              <button type="button" onClick={() => setStep(2)} className="flex-1 py-3 text-slate-600 font-bold">Back</button>
              <button type="submit" className="flex-1 py-3 bg-emerald-600 text-white rounded-xl font-bold shadow-lg shadow-emerald-100">
                Register
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default RegisterForm;
