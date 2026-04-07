
import React, { useState } from 'react';
import { SocialPost, User, Comment } from '../types';
import { MockDatabase } from '../services/mockDatabase';

interface SocialFeedProps {
  user: User | null;
  posts: SocialPost[];
  setPosts: (posts: SocialPost[]) => void;
}

const ARTICLES = [
  {
    id: 'a1',
    title: 'The Power of Plant-Based Proteins',
    excerpt: 'Discover how switching to lentils, chickpeas, and quinoa can transform your health and the planet.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800',
    category: 'Nutrition'
  },
  {
    id: 'a2',
    title: 'Sustainable Living: 10 Easy Tips',
    excerpt: 'Small changes in your daily routine can lead to a massive reduction in your carbon footprint.',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800',
    category: 'Lifestyle'
  },
  {
    id: 'a3',
    title: 'Green Diet and Mental Clarity',
    excerpt: 'Recent studies show a direct link between high-fiber plant diets and improved cognitive function.',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800',
    category: 'Science'
  }
];

const SocialFeed: React.FC<SocialFeedProps> = ({ user, posts, setPosts }) => {
  const [newPostContent, setNewPostContent] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAddPost = async () => {
    if (!user || !newPostContent.trim()) return;
    setLoading(true);
    const newPost: SocialPost = {
      id: Date.now().toString(),
      userId: user.id,
      username: user.username,
      content: newPostContent,
      likes: 0,
      dislikes: 0,
      rating: 0,
      comments: [],
      timestamp: Date.now(),
      imageUrl: `https://images.unsplash.com/photo-${1510000000000 + Math.floor(Math.random() * 50000000)}?auto=format&fit=crop&q=80&w=800`,
      type: 'post'
    };
    const updated = await MockDatabase.addPost(newPost);
    setPosts(updated);
    setNewPostContent('');
    setLoading(false);
  };

  const handleLike = async (postId: string, type: 'like' | 'dislike') => {
    if (!user) {
      alert('Please sign in to like or dislike posts!');
      return;
    }
    const updated = await MockDatabase.toggleLike(postId, type);
    setPosts(updated);
  };

  const handleAddComment = async (postId: string, content: string) => {
    if (!user) {
      alert('Please sign in to comment!');
      return;
    }
    const comment: Comment = {
      id: Date.now().toString(),
      postId,
      userId: user.id,
      username: user.username,
      content,
      timestamp: Date.now()
    };
    const updated = await MockDatabase.addComment(postId, comment);
    setPosts(updated);
  };

  return (
    <div className="space-y-12">
      {/* Featured Articles Section */}
      <section>
        <h2 className="text-xl font-black text-slate-800 mb-6 flex items-center gap-3">
          <span className="text-2xl">🌱</span> Featured Articles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ARTICLES.map(article => (
            <div key={article.id} className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all group cursor-pointer">
              <div className="h-40 overflow-hidden relative">
                <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-black text-emerald-600 uppercase tracking-widest">
                  {article.category}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-black text-slate-800 text-sm mb-2 line-clamp-2">{article.title}</h3>
                <p className="text-slate-500 text-[11px] leading-relaxed line-clamp-3">{article.excerpt}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="h-px bg-slate-200 w-full opacity-50" />

      {user && (
        <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100">
          <div className="flex gap-4">
            <div className="w-14 h-14 rounded-2xl green-gradient flex-shrink-0 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-emerald-100">
              {user.username[0].toUpperCase()}
            </div>
            <div className="flex-1">
              <textarea
                placeholder={`Hi ${user.username}, what's on your healthy plate today?`}
                className="w-full h-24 p-5 rounded-[1.5rem] bg-slate-50 border border-slate-100 outline-none focus:ring-4 focus:ring-emerald-500/10 resize-none mb-4 text-sm font-medium transition-all"
                value={newPostContent}
                onChange={e => setNewPostContent(e.target.value)}
              />
              <div className="flex justify-between items-center">
                <label className="text-emerald-600 font-bold text-xs cursor-pointer flex items-center gap-2 hover:bg-emerald-50 px-3 py-2 rounded-xl transition-all">
                  <span className="text-xl">📸</span> Upload Meal Photo
                  <input type="file" hidden accept="image/*" />
                </label>
                <button 
                  onClick={handleAddPost} 
                  disabled={loading || !newPostContent.trim()}
                  className="px-8 py-3 bg-emerald-600 text-white rounded-2xl font-black text-sm shadow-xl shadow-emerald-200 hover:scale-105 transition-all disabled:opacity-30"
                >
                  Share Update
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-12">
        <h2 className="text-xl font-black text-slate-800 mb-2 flex items-center gap-3">
          <span className="text-2xl">🤝</span> Community Feed
        </h2>
        {posts.filter(p => p.type === 'post').length === 0 ? (
          <div className="text-center py-20 bg-white rounded-[3rem] border border-dashed border-slate-200">
            <p className="text-slate-400 font-bold">No posts found matching your search.</p>
          </div>
        ) : (
          posts.filter(p => p.type === 'post').map(post => (
            <PostCard 
              key={post.id} 
              post={post} 
              onLike={(type) => handleLike(post.id, type)} 
              onComment={(content) => handleAddComment(post.id, content)} 
            />
          ))
        )}
      </div>
    </div>
  );
};

interface PostCardProps {
  post: SocialPost;
  onLike: (type: 'like' | 'dislike') => void;
  onComment: (content: string) => void;
}

// Properly typed sub-component to resolve 'key' prop assignment errors in JSX
const PostCard: React.FC<PostCardProps> = ({ post, onLike, onComment }) => {
  const [commentInput, setCommentInput] = useState('');
  const [showComments, setShowComments] = useState(false);

  return (
    <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-slate-100 animate-fadeIn">
      <div className="px-8 py-5 flex items-center gap-4 border-b border-slate-50">
        <div className="w-10 h-10 rounded-xl green-gradient flex items-center justify-center text-white font-bold text-sm shadow-sm">{post.username[0].toUpperCase()}</div>
        <div>
          <span className="font-black text-slate-800 block">{post.username}</span>
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{new Date(post.timestamp).toLocaleDateString()}</span>
        </div>
      </div>
      
      {post.imageUrl && (
        <div className="aspect-square w-full overflow-hidden bg-slate-100">
          <img src={post.imageUrl} alt="Post content" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
        </div>
      )}

      <div className="p-8">
        <div className="flex gap-6 mb-6">
          <button onClick={() => onLike('like')} className="group flex items-center gap-2 hover:scale-110 transition-transform">
            <span className="text-2xl group-active:animate-ping">💚</span>
            <span className="font-black text-sm text-slate-600">{post.likes}</span>
          </button>
          <button onClick={() => onLike('dislike')} className="group flex items-center gap-2 hover:scale-110 transition-transform">
            <span className="text-2xl">💔</span>
            <span className="font-black text-sm text-slate-600">{post.dislikes}</span>
          </button>
          <button onClick={() => setShowComments(!showComments)} className="ml-auto text-2xl hover:scale-110 transition-transform">💬</button>
        </div>
        
        <p className="text-sm text-slate-700 leading-relaxed font-medium">
          <span className="font-black mr-2 text-slate-900">{post.username}</span>
          {post.content}
        </p>
        
        {showComments && (
          <div className="mt-8 pt-8 border-t border-slate-50 space-y-4 animate-slideDown">
            {post.comments.map((c) => (
              <div key={c.id} className="text-xs bg-slate-50 p-3 rounded-2xl border border-slate-100/50">
                <span className="font-black mr-2 text-emerald-700">{c.username}</span>
                <span className="text-slate-600 font-medium">{c.content}</span>
              </div>
            ))}
            <div className="flex gap-3 mt-4">
              <input 
                type="text" 
                placeholder="Write a comment..." 
                className="flex-1 text-xs px-5 py-3 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:ring-2 focus:ring-emerald-500" 
                value={commentInput} 
                onChange={e => setCommentInput(e.target.value)} 
                onKeyDown={e => e.key === 'Enter' && (onComment(commentInput), setCommentInput(''))} 
              />
              <button 
                onClick={() => { onComment(commentInput); setCommentInput(''); }} 
                className="px-5 py-3 bg-emerald-50 text-emerald-600 font-black rounded-2xl text-xs"
              >
                Post
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SocialFeed;
