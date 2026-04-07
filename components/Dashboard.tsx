
import React, { useLayoutEffect, useRef } from 'react';
import { User, FoodLog } from '../types';

interface DashboardProps {
  user: User;
  logs: FoodLog[];
}

const Dashboard: React.FC<DashboardProps> = ({ user, logs }) => {
  const containerRef = useRef(null);
  const today = new Date().toISOString().split('T')[0];
  const todayLogs = logs.filter(l => l.date === today);
  const totalCals = todayLogs.reduce((acc, l) => acc + l.calories, 0);
  const goal = user.calorieGoal || 2000;
  const progressPercent = Math.min(100, (totalCals / goal) * 100);
  const remaining = goal - totalCals;

  // Mock macro breakdown based on calories for visual richness
  const protein = Math.round((totalCals * 0.3) / 4);
  const carbs = Math.round((totalCals * 0.45) / 4);
  const fats = Math.round((totalCals * 0.25) / 9);

  useLayoutEffect(() => {
    // @ts-ignore
    gsap.from(".dash-card", {
      opacity: 0,
      y: 20,
      duration: 0.6,
      stagger: 0.1,
      ease: "power3.out"
    });
  }, []);

  return (
    <div className="space-y-8 animate-fadeIn" ref={containerRef}>
      {/* Header Summary Section */}
      <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-slate-100 dash-card">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="space-y-2">
            <h2 className="text-3xl font-black text-slate-800">Activity Summary</h2>
            <p className="text-slate-500 font-medium">Your nutritional progress for {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
          </div>
          <div className="flex items-center gap-4 bg-emerald-50 px-6 py-4 rounded-3xl border border-emerald-100">
            <div className="w-12 h-12 green-gradient rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg">🎯</div>
            <div>
              <div className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Daily Target</div>
              <div className="text-xl font-black text-slate-800">{goal} <span className="text-xs text-slate-400">kcal</span></div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Main Progress Ring / Bar */}
          <div className="md:col-span-2 space-y-6">
            <div className="flex justify-between items-end">
              <div>
                <span className="text-5xl font-black text-slate-900">{totalCals}</span>
                <span className="text-lg font-bold text-slate-400 ml-2">Consumed</span>
              </div>
              <div className="text-right">
                <span className={`text-2xl font-black ${remaining < 0 ? 'text-red-500' : 'text-emerald-600'}`}>{Math.abs(remaining)}</span>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{remaining < 0 ? 'Over Limit' : 'Left to go'}</div>
              </div>
            </div>
            
            <div className="h-6 w-full bg-slate-100 rounded-full overflow-hidden shadow-inner p-1">
              <div 
                className={`h-full rounded-full transition-all duration-1000 ease-out shadow-sm ${remaining < 0 ? 'bg-red-500' : 'bg-emerald-500'}`} 
                style={{ width: `${progressPercent}%` }} 
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <MacroCard label="Protein" value={protein} unit="g" color="bg-blue-500" />
              <MacroCard label="Carbs" value={carbs} unit="g" color="bg-amber-500" />
              <MacroCard label="Fats" value={fats} unit="g" color="bg-rose-500" />
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="space-y-4">
            <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Health Status</div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-2xl shadow-sm">
                  {user.goal === 'loss' ? '🥗' : '💪'}
                </div>
                <div>
                  <div className="font-black text-slate-800">
                    {user.goal === 'loss' ? 'Weight Loss' : 'Muscle Gain'}
                  </div>
                  <div className="text-[10px] text-emerald-600 font-bold uppercase">Optimal Pace</div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Health Issues</div>
              <div className="flex flex-wrap gap-2">
                {user.healthIssues && user.healthIssues.length > 0 ? (
                  user.healthIssues.map((issue, i) => (
                    <span key={i} className="px-3 py-1 bg-white border border-slate-100 text-slate-600 text-[10px] font-bold rounded-lg shadow-sm">
                      {issue}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-slate-400 font-medium italic">No issues reported.</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm dash-card">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <span className="text-emerald-500 text-lg">📈</span> Weekly Projection
          </h3>
          <div className="grid grid-cols-7 gap-3 h-32 items-end mb-6">
            {[45, 75, 55, 90, 50, 85, 65].map((h, i) => (
              <div key={i} className="flex flex-col items-center gap-2 group cursor-pointer">
                <div className="relative w-full h-full flex flex-col justify-end">
                   <div className="w-full bg-emerald-50 rounded-lg group-hover:bg-emerald-100 transition-colors h-full absolute top-0" />
                   <div 
                    className="w-full bg-emerald-500 rounded-lg group-hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-100/50 relative z-10" 
                    style={{ height: `${h}%` }} 
                   />
                </div>
                <div className="text-[9px] font-black text-slate-400 uppercase">D{i+1}</div>
              </div>
            ))}
          </div>
          <div className="p-4 bg-emerald-50 rounded-2xl text-[11px] text-emerald-800 font-medium leading-relaxed border border-emerald-100">
            <span className="font-black">Smart Insight:</span> Based on your logs, you're most consistent during the first half of the week. Try meal prepping for Thursdays to avoid overages!
          </div>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm dash-card">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <span className="text-emerald-500 text-lg">💡</span> AI Suggestions
          </h3>
          <div className="space-y-4">
            <SuggestionItem 
              icon="🥦" 
              title="Increase Fibrous Greens" 
              desc="Adding 2 cups of broccoli today could improve digestion by 15%."
            />
            <SuggestionItem 
              icon="💧" 
              title="Hydration Check" 
              desc="You're slightly behind on water intake. Aim for 3 more glasses."
            />
            <SuggestionItem 
              icon="⏰" 
              title="Eating Window" 
              desc="Your last meal was 4 hours ago. A small snack like almonds is recommended."
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const MacroCard = ({ label, value, unit, color }: any) => (
  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-center gap-3">
    <div className={`w-2 h-10 rounded-full ${color}`} />
    <div>
      <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{label}</div>
      <div className="text-lg font-black text-slate-800">{value}<span className="text-xs font-bold text-slate-400 ml-0.5">{unit}</span></div>
    </div>
  </div>
);

const SuggestionItem = ({ icon, title, desc }: any) => (
  <div className="flex gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
    <div className="text-2xl">{icon}</div>
    <div>
      <h4 className="text-sm font-black text-slate-800">{title}</h4>
      <p className="text-[11px] text-slate-500 leading-tight mt-1">{desc}</p>
    </div>
  </div>
);

export default Dashboard;
