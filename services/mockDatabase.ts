
import { AppState, User, FoodLog, SocialPost, Comment } from '../types';

const DB_KEY = 'green_diet_db_v1';

const INITIAL_STATE: AppState = {
  user: null,
  users: [
    {
      id: 'u1',
      username: 'arsalan',
      password: '123',
      email: 'arsalan@greendiet.com',
      phone: '123-456-7890',
      calorieGoal: 2200,
      goal: 'loss'
    }
  ],
  logs: [],
  posts: [
    {
      id: 'p1',
      userId: 'system',
      username: 'GreenBot',
      content: 'Starting my 30-day green challenge! 🥗 Who is with me?',
      likes: 24,
      dislikes: 0,
      rating: 5,
      comments: [
        { id: 'c1', postId: 'p1', userId: 'u2', username: 'HealthyLife', content: 'I am in! Let\'s go!', timestamp: Date.now() }
      ],
      timestamp: Date.now() - 3600000,
      imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800',
      type: 'post'
    }
  ]
};

export class MockDatabase {
  static getState(): AppState {
    const data = localStorage.getItem(DB_KEY);
    if (!data) return INITIAL_STATE;
    try {
      const state = JSON.parse(data);
      // Migrate old data if 'users' array is missing
      if (!state.users) {
        state.users = state.user ? [state.user] : [];
        // Ensure arsalan is always there for this demo
        if (!state.users.find((u: any) => u.username === 'arsalan')) {
          state.users.push(INITIAL_STATE.users[0]);
        }
      }
      return state;
    } catch {
      return INITIAL_STATE;
    }
  }

  static setState(state: AppState) {
    localStorage.setItem(DB_KEY, JSON.stringify(state));
  }

  static async verifyUsername(username: string): Promise<boolean> {
    await new Promise(r => setTimeout(r, 400));
    const state = this.getState();
    const exists = state.users.some(u => u.username.toLowerCase() === username.toLowerCase());
    return !exists;
  }

  static async login(username: string, password: string): Promise<User | null> {
    await new Promise(r => setTimeout(r, 600));
    const state = this.getState();
    const foundUser = state.users.find(u => u.username === username && u.password === password);
    if (foundUser) {
      state.user = foundUser;
      this.setState(state);
      return foundUser;
    }
    return null;
  }

  static async register(user: User): Promise<User> {
    const state = this.getState();
    const newUser = { ...user, token: 'mock-jwt-' + Math.random() };
    state.users.push(newUser);
    state.user = newUser;
    this.setState(state);
    return state.user;
  }

  static async updateUser(updates: Partial<User>): Promise<User | null> {
    const state = this.getState();
    if (state.user) {
      const updatedUser = { ...state.user, ...updates };
      state.user = updatedUser;
      // Update in users array too
      state.users = state.users.map(u => u.id === updatedUser.id ? updatedUser : u);
      this.setState(state);
      return updatedUser;
    }
    return null;
  }

  static logout() {
    const state = this.getState();
    state.user = null;
    this.setState(state);
  }

  static async queryPosts(type?: 'post' | 'review'): Promise<SocialPost[]> {
    const state = this.getState();
    const filtered = type ? state.posts.filter(p => p.type === type) : state.posts;
    return filtered.sort((a, b) => b.timestamp - a.timestamp);
  }

  static async addPost(post: SocialPost) {
    const state = this.getState();
    state.posts.unshift(post);
    this.setState(state);
    return state.posts;
  }

  static async toggleLike(postId: string, type: 'like' | 'dislike') {
    const state = this.getState();
    const post = state.posts.find(p => p.id === postId);
    if (post) {
      if (type === 'like') post.likes++;
      else post.dislikes++;
      this.setState(state);
    }
    return state.posts;
  }

  static async addComment(postId: string, comment: Comment) {
    const state = this.getState();
    const post = state.posts.find(p => p.id === postId);
    if (post) {
      post.comments.push(comment);
      this.setState(state);
    }
    return state.posts;
  }

  static async addLog(log: FoodLog) {
    const state = this.getState();
    state.logs.push(log);
    this.setState(state);
    return state.logs;
  }

  static async deleteLog(logId: string) {
    const state = this.getState();
    state.logs = state.logs.filter(l => l.id !== logId);
    this.setState(state);
    return state.logs;
  }

  static getLogs(userId: string) {
    return this.getState().logs.filter(l => l.userId === userId);
  }
}
