import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { storage, generateId } from '@/utils/storage';
import type { User, Child, UserType } from '@/types';

interface AuthContextType {
  user: User | null;
  children: Child[];
  activeChild: Child | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  signUp: (name: string, email: string, userType: UserType) => Promise<void>;
  signIn: (email: string) => Promise<boolean>;
  signInWithGoogle: (googleUser: { email: string; name: string; avatarUrl?: string }, userType: UserType) => Promise<void>;
  signOut: () => Promise<void>;
  addChild: (name: string, age: number, avatarIndex: number) => Promise<Child>;
  updateChild: (childId: string, updates: Partial<Child>) => Promise<void>;
  removeChild: (childId: string) => Promise<void>;
  setActiveChild: (childId: string) => Promise<void>;
  updateUser: (updates: Partial<User>) => Promise<void>;
  deleteAccount: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children: childrenProp }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [children, setChildren] = useState<Child[]>([]);
  const [activeChild, setActiveChildState] = useState<Child | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const savedUser = await storage.getUser();
      if (savedUser) {
        setUser(savedUser);
        const savedChildren = await storage.getChildren();
        setChildren(savedChildren);
        const activeChildId = await storage.getActiveChildId();
        if (activeChildId) {
          const active = savedChildren.find(c => c.id === activeChildId);
          setActiveChildState(active || savedChildren[0] || null);
        } else if (savedChildren.length > 0) {
          setActiveChildState(savedChildren[0]);
        }
      }
    } catch (error) {
      console.error('Error loading user:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const signUp = async (name: string, email: string, userType: UserType) => {
    const newUser: User = {
      id: generateId(),
      name,
      email,
      userType,
      avatarIndex: 0,
      createdAt: new Date().toISOString(),
    };
    await storage.setUser(newUser);
    setUser(newUser);
  };

  const signIn = async (email: string): Promise<boolean> => {
    const savedUser = await storage.getUser();
    if (savedUser && savedUser.email === email) {
      setUser(savedUser);
      const savedChildren = await storage.getChildren();
      setChildren(savedChildren);
      if (savedChildren.length > 0) {
        const activeChildId = await storage.getActiveChildId();
        const active = savedChildren.find(c => c.id === activeChildId) || savedChildren[0];
        setActiveChildState(active);
      }
      return true;
    }
    return false;
  };

  const signInWithGoogle = async (googleUser: { email: string; name: string; avatarUrl?: string }, userType: UserType) => {
    let savedUser = await storage.getUser();
    if (!savedUser || savedUser.email !== googleUser.email) {
      const newUser: User = {
        id: generateId(),
        name: googleUser.name,
        email: googleUser.email,
        userType,
        avatarIndex: 0,
        createdAt: new Date().toISOString(),
      };
      await storage.setUser(newUser);
      savedUser = newUser;
    }
    setUser(savedUser);
    const savedChildren = await storage.getChildren();
    setChildren(savedChildren);
    if (savedChildren.length > 0) {
      const activeChildId = await storage.getActiveChildId();
      const active = savedChildren.find(c => c.id === activeChildId) || savedChildren[0];
      setActiveChildState(active);
    }
  };

  const signOut = async () => {
    setUser(null);
    setChildren([]);
    setActiveChildState(null);
  };

  const addChild = async (name: string, age: number, avatarIndex: number): Promise<Child> => {
    const newChild: Child = {
      id: generateId(),
      name,
      age,
      avatarIndex,
      assessmentCompleted: false,
      createdAt: new Date().toISOString(),
    };
    await storage.addChild(newChild);
    const updatedChildren = [...children, newChild];
    setChildren(updatedChildren);
    if (!activeChild) {
      setActiveChildState(newChild);
      await storage.setActiveChildId(newChild.id);
    }
    return newChild;
  };

  const updateChild = async (childId: string, updates: Partial<Child>) => {
    await storage.updateChild(childId, updates);
    const updatedChildren = children.map(c => 
      c.id === childId ? { ...c, ...updates } : c
    );
    setChildren(updatedChildren);
    if (activeChild?.id === childId) {
      setActiveChildState({ ...activeChild, ...updates });
    }
  };

  const removeChild = async (childId: string) => {
    await storage.removeChild(childId);
    const updatedChildren = children.filter(c => c.id !== childId);
    setChildren(updatedChildren);
    if (activeChild?.id === childId) {
      const newActive = updatedChildren[0] || null;
      setActiveChildState(newActive);
      if (newActive) {
        await storage.setActiveChildId(newActive.id);
      }
    }
  };

  const setActiveChild = async (childId: string) => {
    const child = children.find(c => c.id === childId);
    if (child) {
      setActiveChildState(child);
      await storage.setActiveChildId(childId);
    }
  };

  const updateUser = async (updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      await storage.setUser(updatedUser);
      setUser(updatedUser);
    }
  };

  const deleteAccount = async () => {
    await storage.clearAllData();
    setUser(null);
    setChildren([]);
    setActiveChildState(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        children,
        activeChild,
        isLoading,
        isAuthenticated: !!user,
        signUp,
        signIn,
        signInWithGoogle,
        signOut,
        addChild,
        updateChild,
        removeChild,
        setActiveChild,
        updateUser,
        deleteAccount,
      }}
    >
      {childrenProp}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
