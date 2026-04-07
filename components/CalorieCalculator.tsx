
import React, { useState } from 'react';
import { User } from '../types';

interface CalorieCalculatorProps {
  user: User | null;
  onUpdateGoal?: (goal: number) => void;
}

const CalorieCalculator: React.FC<CalorieCalculatorProps> = ({ user, onUpdateGoal }) => {
  const [weight, setWeight] = useState(user?.weight?.toString() || '');
  const [height, setHeight] = useState(user?.height?.toString() || '');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [activity, setActivity] = useState('1.2');
  const [goal, setGoal] = useState<'loss' | 'gain' | 'maintain'>('maintain');
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseFloat(age);
    const act = parseFloat(activity);

    if (isNaN(w) || isNaN(h) || isNaN(a)) {
      alert('Please enter valid numbers for weight, height, and age.');
      return;
    }

    // Mifflin-St Jeor Equation
    let bmr = (10 * w) + (6.25 * h) - (5 * a);
    if (gender === 'male') {
      bmr += 5;
    } else {
      bmr -= 161;
    }

    let tdee = bmr * act;

    if (goal === 'loss') {
      tdee -= 500;
    } else if (goal === 'gain') {
      tdee += 500;
    }

    const finalGoal = Math.round(tdee);
    setResult(finalGoal);
  };

  const handleApply = () => {
    if (result && onUpdateGoal) {
      onUpdateGoal(result);
      alert(`Calorie goal of ${result} applied to your profile!`);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-slate-100">
        <div className="mb-8">
          <h2 className="text-3xl font-black text-slate-800 mb-2">Goal Recommender</h2>
          <p className="text-slate-500 font-medium">Calculate your daily calorie needs based on your health goals.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Weight (kg)</label>
                <input 
                  type="number" 
                  value={weight} 
                  onChange={e => setWeight(e.target.value)}
                  className="w-full px-5 py-3 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:ring-2 focus:ring-emerald-500 font-bold"
                  placeholder="70"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Height (cm)</label>
                <input 
                  type="number" 
                  value={height} 
                  onChange={e => setHeight(e.target.value)}
                  className="w-full px-5 py-3 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:ring-2 focus:ring-emerald-500 font-bold"
                  placeholder="175"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Age</label>
                <input 
                  type="number" 
                  value={age} 
                  onChange={e => setAge(e.target.value)}
                  className="w-full px-5 py-3 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:ring-2 focus:ring-emerald-500 font-bold"
                  placeholder="25"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Gender</label>
                <div className="flex bg-slate-50 p-1 rounded-2xl border border-slate-100">
                  <button 
                    onClick={() => setGender('male')}
                    className={`flex-1 py-2 rounded-xl text-xs font-black transition-all ${gender === 'male' ? 'bg-white shadow-sm text-emerald-600' : 'text-slate-400'}`}
                  >
                    Male
                  </button>
                  <button 
                    onClick={() => setGender('female')}
                    className={`flex-1 py-2 rounded-xl text-xs font-black transition-all ${gender === 'female' ? 'bg-white shadow-sm text-emerald-600' : 'text-slate-400'}`}
                  >
                    Female
                  </button>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Activity Level</label>
              <select 
                value={activity} 
                onChange={e => setActivity(e.target.value)}
                className="w-full px-5 py-3 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:ring-2 focus:ring-emerald-500 font-bold text-sm"
              >
                <option value="1.2">Sedentary (Little to no exercise)</option>
                <option value="1.375">Lightly Active (1-3 days/week)</option>
                <option value="1.55">Moderately Active (3-5 days/week)</option>
                <option value="1.725">Very Active (6-7 days/week)</option>
                <option value="1.9">Extra Active (Physical job/training)</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Your Goal</label>
              <div className="grid grid-cols-3 gap-3">
                {(['loss', 'maintain', 'gain'] as const).map(g => (
                  <button 
                    key={g}
                    onClick={() => setGoal(g)}
                    className={`py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest border transition-all ${goal === g ? 'bg-emerald-600 border-emerald-600 text-white shadow-lg' : 'bg-white border-slate-100 text-slate-400 hover:border-emerald-200'}`}
                  >
                    {g === 'loss' ? 'Lose' : g === 'gain' ? 'Gain' : 'Stay'}
                  </button>
                ))}
              </div>
            </div>

            <button 
              onClick={calculate}
              className="w-full py-4 green-gradient text-white rounded-[1.5rem] font-black shadow-xl shadow-emerald-200 hover:scale-[1.02] active:scale-95 transition-all"
            >
              Calculate Recommended Goal
            </button>
          </div>

          <div className="flex flex-col justify-center items-center p-10 bg-slate-50 rounded-[3rem] border border-slate-100 relative overflow-hidden">
            {result ? (
              <div className="text-center z-10 animate-scaleIn">
                <div className="text-emerald-600 font-black text-[10px] uppercase tracking-[0.3em] mb-4">Recommended Daily Intake</div>
                <div className="text-7xl font-black text-slate-900 mb-2 leading-none">{result}</div>
                <div className="text-slate-400 font-bold text-sm mb-8">Calories / Day</div>
                
                {user && (
                  <button 
                    onClick={handleApply}
                    className="px-8 py-3 bg-white border-2 border-emerald-600 text-emerald-600 rounded-2xl font-black text-xs hover:bg-emerald-600 hover:text-white transition-all shadow-sm"
                  >
                    Apply to Profile
                  </button>
                )}
                {!user && (
                  <p className="text-[10px] font-bold text-slate-400 italic">Sign in to save this goal to your profile</p>
                )}
              </div>
            ) : (
              <div className="text-center opacity-30">
                <div className="text-8xl mb-4">⚖️</div>
                <p className="text-sm font-black text-slate-400 uppercase tracking-widest">Enter details to see result</p>
              </div>
            )}
            
            {/* Decorative background element */}
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-emerald-100/30 rounded-full blur-3xl"></div>
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t border-slate-50 flex items-center gap-3 text-slate-400">
          <span className="text-xl">⚠️</span>
          <p className="text-[10px] font-bold italic leading-tight">
            Friendly Reminder: This calculator provides an estimation based on standard formulas. It is not medically verified. Please consult with a healthcare professional or nutritionist before making significant changes to your diet.
          </p>
        </div>
      </div>

      <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl">
        <h4 className="text-emerald-400 font-black text-xs uppercase tracking-widest mb-4">Why this matters?</h4>
        <p className="text-slate-300 text-xs leading-relaxed font-medium">
          Understanding your Total Daily Energy Expenditure (TDEE) is the first step towards a sustainable diet. 
          A "Green Diet" isn't just about what you eat, but eating the right amount to minimize waste and maximize your body's efficiency.
        </p>
      </div>
    </div>
  );
};

export default CalorieCalculator;
