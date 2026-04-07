
import React, { useState } from 'react';
import { SocialPost, User } from '../types';
import { MockDatabase } from '../services/mockDatabase';

interface AboutWebsiteProps {
  user: User | null;
  posts: SocialPost[];
  setPosts: (posts: SocialPost[]) => void;
}

const AboutWebsite: React.FC<AboutWebsiteProps> = ({ user, posts, setPosts }) => {
  const [newReview, setNewReview] = useState('');
  const [rating, setRating] = useState(5);

  // Derived state for reviews from global posts list passed in props
  const reviews = posts.filter(p => p.type === 'review');

  const handleAddReview = async () => {
    if (!user) {
      alert('Please sign in to submit a review!');
      return;
    }
    if (!newReview.trim()) return;
    const post: SocialPost = {
      id: Date.now().toString(),
      userId: user.id,
      username: user.username,
      content: newReview,
      likes: 0,
      dislikes: 0,
      rating: rating,
      comments: [],
      timestamp: Date.now(),
      type: 'review'
    };
    const updated = await MockDatabase.addPost(post);
    setPosts(updated);
    setNewReview('');
  };

  const handleLike = async (postId: string, type: 'like' | 'dislike') => {
    if (!user) {
      alert('Please sign in to interact with reviews!');
      return;
    }
    const updated = await MockDatabase.toggleLike(postId, type);
    setPosts(updated);
  };

  return (
    <div className="space-y-10">
      <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100">
        <h2 className="text-3xl font-bold mb-4">How GreenDiet Works</h2>
        <p className="text-slate-600 mb-8 leading-relaxed">
          Combining Gemini AI with nutritional science to build a better future.
        </p>
        
        <div className="aspect-video rounded-3xl overflow-hidden shadow-lg border border-slate-100 mb-8">
          <iframe width="100%" height="100%" src="https://www.youtube.com/embed/fA6Hn9G453E" title="Green Diet" frameBorder="0" allowFullScreen></iframe>
        </div>

        <div className="h-64 rounded-3xl overflow-hidden border border-slate-100 mb-4">
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.8354345093!2d-122.4194155!3d37.7749295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c6c8f4459%3A0xb10ed6d9b5050fa5!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1611111111111" width="100%" height="100%" style={{ border: 0 }} loading="lazy"></iframe>
        </div>
      </div>

      <div className="bg-emerald-50 rounded-[2.5rem] p-8 border border-emerald-100">
        <h3 className="text-xl font-bold mb-4">Healthy Diet Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-2xl">
            <div className="font-bold text-emerald-600">Tip #1: Hydrate</div>
            <div className="text-xs text-slate-500">Drink plenty of water before meals.</div>
          </div>
          <div className="bg-white p-4 rounded-2xl">
            <div className="font-bold text-emerald-600">Tip #2: Local</div>
            <div className="text-xs text-slate-500">Shop at local organic markets.</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100">
        <h3 className="text-xl font-bold mb-6">User Reviews</h3>
        <div className="mb-8 space-y-4">
          <div className="flex gap-1 mb-2">
            {[1, 2, 3, 4, 5].map(s => (
              <button key={s} onClick={() => setRating(s)} className={`text-2xl ${s <= rating ? 'text-amber-400' : 'text-slate-100'}`}>★</button>
            ))}
          </div>
          <textarea placeholder="Your review..." className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-200 outline-none h-24" value={newReview} onChange={e => setNewReview(e.target.value)} />
          <button onClick={handleAddReview} className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold">Submit</button>
        </div>
        <div className="space-y-4">
          {reviews.map(rev => (
            <div key={rev.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="font-bold text-sm mb-1">{rev.username} <span className="text-amber-400">★{rev.rating}</span></div>
              <p className="text-xs text-slate-600 italic">"{rev.content}"</p>
              <div className="flex gap-4 mt-2">
                <button onClick={() => handleLike(rev.id, 'like')} className="text-[10px] font-bold text-slate-400">Helpful ({rev.likes})</button>
                <button onClick={() => handleLike(rev.id, 'dislike')} className="text-[10px] font-bold text-slate-400">Not Helpful ({rev.dislikes})</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutWebsite;
