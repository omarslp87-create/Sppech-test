import AsyncStorage from '@react-native-async-storage/async-storage';
import type { User, Child, AssessmentResult, ExerciseProgress, LevelProgress, Session } from '@/types';

const STORAGE_KEYS = {
  USER: '@nutq/user',
  CHILDREN: '@nutq/children',
  ACTIVE_CHILD_ID: '@nutq/active_child_id',
  ASSESSMENT_RESULTS: '@nutq/assessment_results',
  EXERCISE_PROGRESS: '@nutq/exercise_progress',
  LEVEL_PROGRESS: '@nutq/level_progress',
  SESSIONS: '@nutq/sessions',
  NOTIFICATIONS_ENABLED: '@nutq/notifications_enabled',
  DAILY_REMINDER_TIME: '@nutq/daily_reminder_time',
  ONBOARDING_COMPLETED: '@nutq/onboarding_completed',
};

export const storage = {
  async getUser(): Promise<User | null> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.USER);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error getting user:', error);
      return null;
    }
  },

  async setUser(user: User): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } catch (error) {
      console.error('Error setting user:', error);
    }
  },

  async clearUser(): Promise<void> {
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.USER);
    } catch (error) {
      console.error('Error clearing user:', error);
    }
  },

  async getChildren(): Promise<Child[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.CHILDREN);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting children:', error);
      return [];
    }
  },

  async setChildren(children: Child[]): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.CHILDREN, JSON.stringify(children));
    } catch (error) {
      console.error('Error setting children:', error);
    }
  },

  async addChild(child: Child): Promise<void> {
    try {
      const children = await this.getChildren();
      children.push(child);
      await this.setChildren(children);
    } catch (error) {
      console.error('Error adding child:', error);
    }
  },

  async updateChild(childId: string, updates: Partial<Child>): Promise<void> {
    try {
      const children = await this.getChildren();
      const index = children.findIndex(c => c.id === childId);
      if (index !== -1) {
        children[index] = { ...children[index], ...updates };
        await this.setChildren(children);
      }
    } catch (error) {
      console.error('Error updating child:', error);
    }
  },

  async removeChild(childId: string): Promise<void> {
    try {
      const children = await this.getChildren();
      const filtered = children.filter(c => c.id !== childId);
      await this.setChildren(filtered);
    } catch (error) {
      console.error('Error removing child:', error);
    }
  },

  async getActiveChildId(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(STORAGE_KEYS.ACTIVE_CHILD_ID);
    } catch (error) {
      console.error('Error getting active child ID:', error);
      return null;
    }
  },

  async setActiveChildId(childId: string): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.ACTIVE_CHILD_ID, childId);
    } catch (error) {
      console.error('Error setting active child ID:', error);
    }
  },

  async getAssessmentResults(): Promise<AssessmentResult[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.ASSESSMENT_RESULTS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting assessment results:', error);
      return [];
    }
  },

  async addAssessmentResult(result: AssessmentResult): Promise<void> {
    try {
      const results = await this.getAssessmentResults();
      results.push(result);
      await AsyncStorage.setItem(STORAGE_KEYS.ASSESSMENT_RESULTS, JSON.stringify(results));
    } catch (error) {
      console.error('Error adding assessment result:', error);
    }
  },

  async getLatestAssessmentResult(childId?: string): Promise<AssessmentResult | null> {
    try {
      const results = await this.getAssessmentResults();
      const filtered = childId 
        ? results.filter(r => r.childId === childId)
        : results.filter(r => !r.childId);
      return filtered.length > 0 ? filtered[filtered.length - 1] : null;
    } catch (error) {
      console.error('Error getting latest assessment result:', error);
      return null;
    }
  },

  async getExerciseProgress(): Promise<ExerciseProgress[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.EXERCISE_PROGRESS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting exercise progress:', error);
      return [];
    }
  },

  async updateExerciseProgress(progress: ExerciseProgress): Promise<void> {
    try {
      const allProgress = await this.getExerciseProgress();
      const index = allProgress.findIndex(p => p.id === progress.id);
      if (index !== -1) {
        allProgress[index] = progress;
      } else {
        allProgress.push(progress);
      }
      await AsyncStorage.setItem(STORAGE_KEYS.EXERCISE_PROGRESS, JSON.stringify(allProgress));
    } catch (error) {
      console.error('Error updating exercise progress:', error);
    }
  },

  async getLevelProgress(): Promise<LevelProgress[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.LEVEL_PROGRESS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting level progress:', error);
      return [];
    }
  },

  async updateLevelProgress(progress: LevelProgress): Promise<void> {
    try {
      const allProgress = await this.getLevelProgress();
      const index = allProgress.findIndex(p => p.id === progress.id);
      if (index !== -1) {
        allProgress[index] = progress;
      } else {
        allProgress.push(progress);
      }
      await AsyncStorage.setItem(STORAGE_KEYS.LEVEL_PROGRESS, JSON.stringify(allProgress));
    } catch (error) {
      console.error('Error updating level progress:', error);
    }
  },

  async getSessions(): Promise<Session[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.SESSIONS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting sessions:', error);
      return [];
    }
  },

  async addSession(session: Session): Promise<void> {
    try {
      const sessions = await this.getSessions();
      sessions.push(session);
      await AsyncStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(sessions));
    } catch (error) {
      console.error('Error adding session:', error);
    }
  },

  async updateSession(sessionId: string, updates: Partial<Session>): Promise<void> {
    try {
      const sessions = await this.getSessions();
      const index = sessions.findIndex(s => s.id === sessionId);
      if (index !== -1) {
        sessions[index] = { ...sessions[index], ...updates };
        await AsyncStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(sessions));
      }
    } catch (error) {
      console.error('Error updating session:', error);
    }
  },

  async getNotificationsEnabled(): Promise<boolean> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.NOTIFICATIONS_ENABLED);
      return data === 'true';
    } catch (error) {
      console.error('Error getting notifications enabled:', error);
      return false;
    }
  },

  async setNotificationsEnabled(enabled: boolean): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.NOTIFICATIONS_ENABLED, enabled.toString());
    } catch (error) {
      console.error('Error setting notifications enabled:', error);
    }
  },

  async getDailyReminderTime(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(STORAGE_KEYS.DAILY_REMINDER_TIME);
    } catch (error) {
      console.error('Error getting daily reminder time:', error);
      return null;
    }
  },

  async setDailyReminderTime(time: string): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.DAILY_REMINDER_TIME, time);
    } catch (error) {
      console.error('Error setting daily reminder time:', error);
    }
  },

  async getOnboardingCompleted(): Promise<boolean> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.ONBOARDING_COMPLETED);
      return data === 'true';
    } catch (error) {
      console.error('Error getting onboarding completed:', error);
      return false;
    }
  },

  async setOnboardingCompleted(completed: boolean): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.ONBOARDING_COMPLETED, completed.toString());
    } catch (error) {
      console.error('Error setting onboarding completed:', error);
    }
  },

  async clearAllData(): Promise<void> {
    try {
      const keys = Object.values(STORAGE_KEYS);
      await AsyncStorage.multiRemove(keys);
    } catch (error) {
      console.error('Error clearing all data:', error);
    }
  },
};

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}
