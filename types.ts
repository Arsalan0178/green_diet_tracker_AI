
export enum MealType {
  BREAKFAST = 'Breakfast',
  LUNCH = 'Lunch',
  DINNER = 'Dinner',
  SNACK = 'Snack',
  BRUNCH = 'Brunch',
  SUPPER = 'Supper'
}

export interface User {
  id: string;
  username: string;
  email: string;
  phone: string;
  password?: string;
  avatar?: string;
  token?: string;
  weight?: number;
  height?: number;
  goal?: 'gain' | 'loss';
  calorieGoal?: number;
  healthIssues?: string[];
}

export interface FoodLog {
  id: string;
  userId: string;
  date: string;
  meal: string;
  foodName: string;
  calories: number;
  imageUrl?: string;
}

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  username: string;
  content: string;
  timestamp: number;
}

export interface SocialPost {
  id: string;
  userId: string;
  username: string;
  content: string;
  likes: number;
  dislikes: number;
  rating: number;
  comments: Comment[];
  imageUrl?: string;
  timestamp: number;
  type: 'post' | 'review';
}

export interface AppState {
  user: User | null; // Current logged-in user session
  users: User[];    // Registered users list
  logs: FoodLog[];
  posts: SocialPost[];
}
