import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth } from '../services/firestore';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
} from 'firebase/auth';

type AuthContextType = {
  user: any | null;
  viewMode: 'judge' | 'organizer';
  setViewMode: (v: 'judge' | 'organizer') => void;
  loginWithEmail: () => Promise<void>;
  registerWithEmail: () => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<any | null>(null);
  const [viewMode, setViewMode] = useState<'judge' | 'organizer'>('judge');

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
    return () => unsub();
  }, []);

  const loginWithEmail = async () => {
    const email = prompt('Enter email:')!;
    const pass = prompt('Enter password:')!;
    await signInWithEmailAndPassword(auth, email, pass);
  };
  const registerWithEmail = async () => {
    const email = prompt('Enter email:')!;
    const pass = prompt('Enter password (min 6):')!;
    await createUserWithEmailAndPassword(auth, email, pass);
  };
  const logout = async () => {
    await signOut(auth);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        viewMode,
        setViewMode,
        loginWithEmail,
        registerWithEmail,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthState = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuthState must be used inside AuthProvider');
  return ctx;
};

export { AuthContext as default };
