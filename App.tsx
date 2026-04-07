
import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import Layout from './components/Layout';
import AuthPages from './components/AuthPages';
import Diary from './components/Diary';
import SocialFeed from './components/SocialFeed';
import AICalorieTracker from './components/AICalorieTracker';
import AboutWebsite from './components/AboutWebsite';
import CalorieCalculator from './components/CalorieCalculator';
import Recipes from './components/Recipes';
import { User, FoodLog, SocialPost } from './types';
import { MockDatabase } from './services/mockDatabase';

type Tab = 'home' | 'diary' | 'ai' | 'about' | 'auth' | 'goals' | 'recipes';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [logs, setLogs] = useState<FoodLog[]>([]);
  const [posts, setPosts] = useState<SocialPost[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const contentRef = useRef(null);

  useEffect(() => {
    const state = MockDatabase.getState();
    if (state.user) {
      setUser(state.user);
      setLogs(state.logs || []);
      setPosts(state.posts || []);
    } else {
      // Still fetch posts for unauthenticated users
      MockDatabase.queryPosts().then(setPosts);
    }
  }, []);

  useLayoutEffect(() => {
    if (contentRef.current) {
      // @ts-ignore
      gsap.fromTo(contentRef.current, 
        { opacity: 0, scale: 0.99, y: 15 },
        { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: 'power2.out' }
      );
    }
  }, [activeTab, user]);

  const handleLogout = () => {
    MockDatabase.logout();
    setUser(null);
    setLogs([]);
    // Keep posts but they might need refresh if user-specific
    MockDatabase.queryPosts().then(setPosts);
    setActiveTab('home');
  };

  const handleLoginSuccess = (u: User) => {
    setUser(u);
    const freshLogs = MockDatabase.getLogs(u.id);
    setLogs(freshLogs);
    MockDatabase.queryPosts().then(setPosts);
    setActiveTab('home');
  };

  const updateLogs = (newLogs: FoodLog[]) => setLogs([...newLogs]);
  const updatePosts = (newPosts: SocialPost[]) => setPosts([...newPosts]);
  const onUserUpdate = (u: User) => setUser(u);

  const handleUpdateCalorieGoal = async (newGoal: number) => {
    const updated = await MockDatabase.updateUser({ calorieGoal: newGoal });
    if (updated) {
      setUser(updated);
    }
  };

  // Common derived data for sidebar
  const today = new Date().toISOString().split('T')[0];
  const todayLogs = logs.filter(l => l.date === today);

  const filteredPosts = posts.filter(p => 
    p.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Layout user={user} onLogout={handleLogout} onSearch={setSearchQuery}>
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 pb-24">
        
        {/* Main Content Area */}
        <div className="flex-1 lg:max-w-[calc(100%-400px)]">
          <div className="sticky top-24 z-40 glass border border-white/50 bg-white/80 rounded-[2rem] p-2 shadow-2xl shadow-emerald-100/50 mb-10 flex justify-between items-center overflow-x-auto no-scrollbar">
            <NavBtn active={activeTab === 'home'} onClick={() => setActiveTab('home')} icon="🏠" label="Home" />
            <NavBtn active={activeTab === 'recipes'} onClick={() => setActiveTab('recipes')} icon="🥗" label="Recipes" />
            <NavBtn active={activeTab === 'goals'} onClick={() => setActiveTab('goals')} icon="⚖️" label="Goals" />
            {user && <NavBtn active={activeTab === 'diary'} onClick={() => setActiveTab('diary')} icon="📖" label="Diary" />}
            {user && <NavBtn active={activeTab === 'ai'} onClick={() => setActiveTab('ai')} icon="🤖" label="AI" />}
            <NavBtn active={activeTab === 'about'} onClick={() => setActiveTab('about')} icon="ℹ️" label="About" />
            {!user && <NavBtn active={activeTab === 'auth'} onClick={() => setActiveTab('auth')} icon="👤" label="Sign In" />}
          </div>

          <div ref={contentRef}>
            {activeTab === 'home' && <SocialFeed user={user} posts={filteredPosts} setPosts={updatePosts} />}
            {activeTab === 'recipes' && <Recipes />}
            {activeTab === 'goals' && <CalorieCalculator user={user} onUpdateGoal={handleUpdateCalorieGoal} />}
            {activeTab === 'diary' && user && <Diary user={user} logs={logs} setLogs={updateLogs} />}
            {activeTab === 'ai' && user && <AICalorieTracker user={user} onUserUpdate={onUserUpdate} />}
            {activeTab === 'about' && <AboutWebsite user={user} posts={posts} setPosts={updatePosts} />}
            {activeTab === 'auth' && !user && (
              <div className="flex justify-center py-10">
                <AuthPages onSuccess={handleLoginSuccess} />
              </div>
            )}
          </div>
        </div>

        {/* Right Panels Column - Persistent Quick Access */}
        <div className="lg:w-[360px] flex flex-col gap-6 sticky lg:top-24 h-fit">
          
          {/* Quick Logs Panel (Now shifted to the top of the sidebar) */}
          {activeTab !== 'recipes' && activeTab !== 'goals' && activeTab !== 'about' && activeTab !== 'auth' && (
            <div className="bg-white rounded-[2.5rem] p-6 shadow-xl shadow-emerald-100/30 border border-slate-100 animate-fadeIn">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 flex justify-between items-center">
                <span className="flex items-center gap-2"><span className="text-sm">🍱</span> Today's Meals</span>
                <span className="text-[10px] bg-emerald-50 text-emerald-600 font-black px-2 py-0.5 rounded-full">{todayLogs.length}</span>
              </h3>
              <div className="space-y-3 custom-scroll max-h-[300px] overflow-y-auto pr-1">
                {todayLogs.length === 0 ? (
                  <div className="text-center py-8 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">Your plate is empty</p>
                  </div>
                ) : (
                  todayLogs.map(log => (
                    <div key={log.id} className="p-3 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between hover:bg-white hover:border-emerald-200 transition-all cursor-default group">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center font-black text-emerald-600 text-[10px] shadow-sm group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                          {log.meal[0]}
                        </div>
                        <div className="overflow-hidden">
                          <div className="text-[10px] font-black text-slate-800 truncate">{log.foodName}</div>
                          <div className="text-[8px] font-bold text-emerald-500 uppercase">{log.meal}</div>
                        </div>
                      </div>
                      <div className="text-[10px] font-black text-slate-900">{log.calories} <span className="text-[8px] text-slate-400 uppercase">cal</span></div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Inspirational Tip Panel */}
          <div className="green-gradient rounded-[2.5rem] p-8 text-white shadow-2xl shadow-emerald-200 animate-fadeIn" style={{ animationDelay: '0.1s' }}>
            <div className="text-2xl mb-4">✨</div>
            <h4 className="font-black text-base mb-2 italic">Eco-Nutrition Fact</h4>
            <p className="text-emerald-50 text-[11px] leading-relaxed opacity-90 font-medium">
              Did you know that plant-based protein sources like lentils have a carbon footprint 40x lower than beef? Healthy for you, healthy for the planet! 🌍
            </p>
          </div>

          {/* New Helpful Links Panel to fill space */}
          <div className="bg-slate-900 rounded-[2.5rem] p-6 text-white/90 shadow-xl border border-slate-800 animate-fadeIn" style={{ animationDelay: '0.2s' }}>
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400 mb-4">Community Support</h4>
            <div className="space-y-3">
              <a href="#" className="flex items-center justify-between group p-2 hover:bg-white/5 rounded-xl transition-all">
                <span className="text-xs font-bold">Join Global Forum</span>
                <span className="text-emerald-500 group-hover:translate-x-1 transition-transform">→</span>
              </a>
              <a href="#" className="flex items-center justify-between group p-2 hover:bg-white/5 rounded-xl transition-all">
                <span className="text-xs font-bold">Green Recipes 2025</span>
                <span className="text-emerald-500 group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </Layout>
  );
};

const NavBtn = ({ active, onClick, icon, label }: any) => (
  <button onClick={onClick} className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all flex-shrink-0 ${active ? 'bg-emerald-600 text-white shadow-xl scale-105' : 'text-slate-500 hover:bg-emerald-50 hover:text-emerald-600'}`}>
    <span className="text-xl">{icon}</span>
    <span className="text-[10px] uppercase tracking-widest hidden sm:inline">{label}</span>
  </button>
);

export default App;
