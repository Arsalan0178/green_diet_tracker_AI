
import React, { useState } from 'react';
import { MealType, FoodLog, User } from '../types';
import { MockDatabase } from '../services/mockDatabase';

interface DiaryProps {
  user: User;
  logs: FoodLog[];
  setLogs: (logs: FoodLog[]) => void;
}

const Diary: React.FC<DiaryProps> = ({ user, logs, setLogs }) => {
  const [categories, setCategories] = useState<string[]>(Object.values(MealType));
  const [selectedMeal, setSelectedMeal] = useState<string>(categories[0]);
  const [foodInput, setFoodInput] = useState('');
  const [calories, setCalories] = useState(250);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [newCat, setNewCat] = useState('');

  const handleAddLog = async () => {
    if (!foodInput.trim()) return;
    const newLog: FoodLog = {
      id: Math.random().toString(36).substr(2, 9),
      userId: user.id,
      date: selectedDate,
      meal: selectedMeal,
      foodName: foodInput,
      calories: calories,
    };
    const updated = await MockDatabase.addLog(newLog);
    setLogs(updated);
    setFoodInput('');
  };

  const handleDeleteLog = async (id: string) => {
    const updated = await MockDatabase.deleteLog(id);
    setLogs(updated);
  };

  const handleAddCategory = () => {
    if (newCat && !categories.includes(newCat)) {
      setCategories([...categories, newCat]);
      setSelectedMeal(newCat);
      setNewCat('');
    }
  };

  const dayLogs = logs.filter(l => l.date === selectedDate);
  const totalCalories = dayLogs.reduce((acc, log) => acc + log.calories, 0);
  const calorieGoal = user.calorieGoal || 2000;
  const remaining = calorieGoal - totalCalories;
  const progressPercent = Math.min(100, (totalCalories / calorieGoal) * 100);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-slate-800">Log Your Meals</h2>
          <input 
            type="date"
            className="px-4 py-2 rounded-xl bg-slate-50 border border-slate-100 outline-none focus:ring-2 focus:ring-emerald-500 font-bold text-sm"
            value={selectedDate}
            onChange={e => setSelectedDate(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedMeal(cat)}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs transition-all border-2 ${
                selectedMeal === cat ? 'bg-emerald-600 text-white border-emerald-600 shadow-lg shadow-emerald-50 scale-105' : 'bg-white text-slate-500 border-slate-100 hover:border-emerald-200'
              }`}
            >
              {cat}
            </button>
          ))}
          <div className="flex items-center gap-2 ml-2 border-l pl-4 border-slate-100">
            <input 
              type="text" 
              placeholder="Add time..." 
              className="text-xs font-bold border-b border-slate-200 outline-none px-2 w-24 bg-transparent focus:border-emerald-500 transition-colors"
              value={newCat}
              onChange={e => setNewCat(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleAddCategory()}
            />
            <button onClick={handleAddCategory} className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 font-bold hover:bg-emerald-600 hover:text-white transition-all">+</button>
          </div>
        </div>

        <div className="bg-emerald-50/50 p-6 rounded-[2rem] border border-emerald-100/50 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block text-[10px] font-bold text-emerald-600 uppercase mb-1 ml-1">Meal Description</label>
              <input
                type="text"
                placeholder="e.g. Avocado Toast with Egg"
                className="w-full px-5 py-4 rounded-2xl bg-white border border-slate-100 outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
                value={foodInput}
                onChange={e => setFoodInput(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-emerald-600 uppercase mb-1 ml-1">Calorie Amount</label>
              <input
                type="number"
                className="w-full px-5 py-4 rounded-2xl bg-white border border-slate-100 outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
                value={calories}
                onChange={e => setCalories(Number(e.target.value))}
              />
            </div>
          </div>
          <button
            onClick={handleAddLog}
            className="w-full py-5 bg-emerald-600 text-white rounded-[1.5rem] font-bold shadow-xl shadow-emerald-100 hover:bg-emerald-700 transition-all hover:scale-[1.01] active:scale-95"
          >
            Save Entry to Diary
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100">
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-4 flex justify-between items-center">
            <span>{new Date(selectedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })} Summary</span>
            <span className="text-emerald-600 bg-emerald-50 px-4 py-1.5 rounded-full text-sm font-black">{totalCalories} kcal</span>
          </h3>
          
          <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
            <div className="flex justify-between items-end mb-2">
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Goal Progress</div>
                <div className="text-lg font-black text-slate-800">{progressPercent.toFixed(0)}%</div>
              </div>
              <div className="text-right">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Remaining</div>
                <div className={`text-lg font-black ${remaining < 0 ? 'text-red-500' : 'text-emerald-600'}`}>
                  {remaining} <span className="text-xs">kcal</span>
                </div>
              </div>
            </div>
            <div className="h-4 w-full bg-slate-200 rounded-full overflow-hidden shadow-inner">
              <div 
                className={`h-full transition-all duration-700 ease-out rounded-full ${remaining < 0 ? 'bg-red-500' : 'bg-emerald-500'}`} 
                style={{ width: `${progressPercent}%` }} 
              />
            </div>
            <div className="mt-3 flex justify-between text-[10px] font-black text-slate-400 uppercase">
              <span>0 kcal</span>
              <span>Target: {calorieGoal} kcal</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {dayLogs.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-4xl mb-4">🥗</div>
              <p className="text-slate-400 font-medium">No meals logged for this day yet.</p>
            </div>
          ) : (
            dayLogs.map(log => (
              <div key={log.id} className="group p-5 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between hover:bg-white hover:border-emerald-200 hover:shadow-md transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center font-bold text-emerald-600">
                    {log.meal[0]}
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-emerald-500 uppercase mb-0.5">{log.meal}</div>
                    <div className="font-bold text-slate-800">{log.foodName}</div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <div className="font-black text-slate-900">{log.calories} <span className="text-[10px] font-bold text-slate-400">KCAL</span></div>
                  </div>
                  <button 
                    onClick={() => handleDeleteLog(log.id)}
                    className="p-2 text-slate-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Diary;
