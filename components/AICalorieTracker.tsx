
import React, { useState } from 'react';
import { User } from '../types';
import { GeminiService } from '../services/geminiService';
import { MockDatabase } from '../services/mockDatabase';

interface AICalorieTrackerProps {
  user: User;
  onUserUpdate: (u: User) => void;
}

const AICalorieTracker: React.FC<AICalorieTrackerProps> = ({ user, onUserUpdate }) => {
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [answers, setAnswers] = useState({
    goal: 'loss',
    weight: user.weight || 70,
    height: user.height || 175,
    activity: 'moderate',
    healthIssues: user.healthIssues?.join(', ') || '',
    dietType: 'Normal'
  });
  const [result, setResult] = useState<{ goal: number; assessment: string } | null>(null);

  const handleAssessment = async () => {
    setLoading(true);
    const consultation = await GeminiService.getHealthConsultation(answers);
    if (consultation) {
      setResult(consultation);
      const updatedUser = await MockDatabase.updateUser({
        weight: answers.weight,
        height: answers.height,
        goal: answers.goal as 'gain' | 'loss',
        calorieGoal: consultation.goal,
        healthIssues: answers.healthIssues.split(',').map(s => s.trim()).filter(s => s)
      });
      if (updatedUser) onUserUpdate(updatedUser);
    } else {
      setResult({ goal: 2000, assessment: "AI failed to connect. Default goal set based on general health guidelines." });
    }
    setLoading(false);
    setStep(3);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-slate-100">
        {step === 0 && (
          <div className="text-center space-y-8 animate-fadeIn">
            <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-5xl shadow-inner">🤖</div>
            <div>
              <h2 className="text-3xl font-black text-slate-800 mb-2">AI Health Advisor</h2>
              <p className="text-slate-500 font-medium">Get a science-backed nutrition plan tailored to your body and goals.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button 
                onClick={() => { setAnswers({...answers, goal: 'loss'}); setStep(1); }} 
                className={`p-8 border-2 rounded-[2rem] text-left transition-all ${answers.goal === 'loss' ? 'border-emerald-500 bg-emerald-50' : 'border-slate-100 hover:border-emerald-200'}`}
              >
                <div className="text-3xl mb-3">🥗</div>
                <div className="font-black text-xl text-slate-800">Lose Weight</div>
                <p className="text-xs text-slate-500 mt-1">Sustainable fat loss through clean eating.</p>
              </button>
              <button 
                onClick={() => { setAnswers({...answers, goal: 'gain'}); setStep(1); }} 
                className={`p-8 border-2 rounded-[2rem] text-left transition-all ${answers.goal === 'gain' ? 'border-blue-500 bg-blue-50' : 'border-slate-100 hover:border-blue-200'}`}
              >
                <div className="text-3xl mb-3">🥩</div>
                <div className="font-black text-xl text-slate-800">Gain Mass</div>
                <p className="text-xs text-slate-500 mt-1">Muscle building with high nutrient density.</p>
              </button>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-8 animate-fadeIn">
            <div>
              <h3 className="text-2xl font-black text-slate-800">Your Body Metrics</h3>
              <p className="text-slate-500 text-sm">We need these to calculate your basal metabolic rate.</p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2 ml-1">Current Weight (kg)</label>
                <input 
                  type="number" 
                  className="w-full p-5 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-bold" 
                  value={answers.weight} 
                  onChange={e => setAnswers({...answers, weight: Number(e.target.value)})} 
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2 ml-1">Height (cm)</label>
                <input 
                  type="number" 
                  className="w-full p-5 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-bold" 
                  value={answers.height} 
                  onChange={e => setAnswers({...answers, height: Number(e.target.value)})} 
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2 ml-1">Daily Activity Level</label>
              <select 
                className="w-full p-5 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-4 focus:ring-emerald-500/10 outline-none font-bold" 
                value={answers.activity} 
                onChange={e => setAnswers({...answers, activity: e.target.value})}
              >
                <option value="sedentary">Sedentary (No exercise)</option>
                <option value="light">Lightly Active (1-2 days/week)</option>
                <option value="moderate">Moderately Active (3-5 days/week)</option>
                <option value="very">Very Active (Daily exercise)</option>
              </select>
            </div>
            <button onClick={() => setStep(2)} className="w-full py-5 bg-emerald-600 text-white rounded-[1.5rem] font-bold shadow-xl shadow-emerald-100">Continue Assessment</button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8 animate-fadeIn">
            <div>
              <h3 className="text-2xl font-black text-slate-800">Health & Lifestyle</h3>
              <p className="text-slate-500 text-sm">Our AI will screen for dietary risks based on these factors.</p>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2 ml-1">Existing Conditions</label>
              <textarea 
                className="w-full p-5 rounded-2xl bg-slate-50 border border-slate-200 min-h-[120px] outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all text-sm font-medium" 
                placeholder="Ex: Diabetes, Gluten Allergy, High Blood Pressure..." 
                value={answers.healthIssues} 
                onChange={e => setAnswers({...answers, healthIssues: e.target.value})} 
              />
            </div>
            <div className="flex gap-4">
              <button onClick={() => setStep(1)} className="flex-1 py-5 text-slate-500 font-bold bg-slate-50 rounded-[1.5rem]">Back</button>
              <button 
                onClick={handleAssessment} 
                disabled={loading} 
                className="flex-2 px-10 py-5 bg-emerald-600 text-white rounded-[1.5rem] font-bold shadow-xl shadow-emerald-100 flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {loading ? <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" /> : 'Run AI Diagnosis'}
              </button>
            </div>
          </div>
        )}

        {step === 3 && result && (
          <div className="space-y-8 animate-scaleIn">
            <div className="text-center p-8 bg-emerald-600 text-white rounded-[2.5rem] shadow-2xl shadow-emerald-200">
              <div className="text-xs font-bold text-emerald-200 uppercase tracking-widest mb-2">Personalized Goal</div>
              <div className="text-6xl font-black">{result.goal}</div>
              <div className="text-emerald-100 font-bold mt-2">Recommended Calories / Day</div>
            </div>
            
            <div className="p-5 bg-amber-50 border border-amber-200 rounded-3xl flex gap-4 items-start shadow-sm">
              <div className="text-2xl">⚠️</div>
              <div>
                <h4 className="text-xs font-black text-amber-800 uppercase mb-1">Safety Disclaimer</h4>
                <p className="text-[11px] leading-relaxed text-amber-700 font-medium">
                  This report is generated using large language models. Results are <strong>not verified by a physician</strong>. Consult a doctor before starting any restrictive diet plan.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="h-px bg-slate-100 flex-1"></div>
                <h4 className="font-black text-slate-400 text-[10px] uppercase tracking-widest">Assessment Detail</h4>
                <div className="h-px bg-slate-100 flex-1"></div>
              </div>
              <p className="text-slate-600 leading-relaxed text-sm bg-slate-50 p-6 rounded-[2rem] border border-slate-100 font-medium italic">
                "{result.assessment}"
              </p>
            </div>
            <button onClick={() => setStep(0)} className="w-full py-5 bg-slate-100 text-slate-700 rounded-[1.5rem] font-bold hover:bg-slate-200 transition-colors">Adjust Parameters</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AICalorieTracker;
