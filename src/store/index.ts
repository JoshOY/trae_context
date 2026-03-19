import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  currentLanguage: 'en' | 'ja' | 'ko';
  level: string;
  xp: number;
  streak: number;
  achievements: string[];
}

export interface CourseNode {
  id: string;
  title: string;
  type: 'vocabulary' | 'grammar' | 'speaking' | 'listening';
  status: 'locked' | 'available' | 'completed';
  score: number;
}

interface AppState {
  user: UserProfile | null;
  progress: Record<string, number>; // lessonId -> score
  login: (user: UserProfile) => void;
  logout: () => void;
  completeLesson: (lessonId: string, score: number, xpGained: number) => void;
  unlockAchievement: (achievementId: string) => void;
  setLanguage: (lang: 'en' | 'ja' | 'ko') => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      user: null,
      progress: {},
      
      login: (user) => set({ user }),
      
      logout: () => set({ user: null, progress: {} }),
      
      completeLesson: (lessonId, score, xpGained) => set((state) => ({
        progress: {
          ...state.progress,
          [lessonId]: Math.max(state.progress[lessonId] || 0, score)
        },
        user: state.user ? {
          ...state.user,
          xp: state.user.xp + xpGained
        } : null
      })),
      
      unlockAchievement: (achievementId) => set((state) => ({
        user: state.user ? {
          ...state.user,
          achievements: state.user.achievements.includes(achievementId) 
            ? state.user.achievements 
            : [...state.user.achievements, achievementId]
        } : null
      })),

      setLanguage: (lang) => set((state) => ({
        user: state.user ? { ...state.user, currentLanguage: lang } : null
      }))
    }),
    {
      name: 'language-learning-storage',
    }
  )
);
