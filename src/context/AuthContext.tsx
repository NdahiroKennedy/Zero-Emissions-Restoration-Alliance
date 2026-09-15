import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import { collection, doc, getDoc, limit, onSnapshot, orderBy, query, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from '../lib/firebase';
import type { Project } from '../types';

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  configured: boolean;
  isAdmin: boolean;
  adminLoading: boolean;
  // Admin-added projects (public content - available whether or not anyone
  // is signed in, so Focus Area pages can render them for every visitor).
  projects: Project[];
  // Notification preference + unseen feed - only meaningful when signed in.
  notificationsEnabled: boolean;
  unseenProjects: Project[];
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  logOut: () => Promise<void>;
  updateDisplayName: (name: string) => Promise<void>;
  markProjectsSeen: () => Promise<void>;
  setNotificationsEnabled: (enabled: boolean) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const googleProvider = new GoogleAuthProvider();

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminLoading, setAdminLoading] = useState(true);
  const [projects, setProjects] = useState<Project[]>([]);
  const [notificationsEnabled, setNotificationsEnabledState] = useState(true);
  const [lastSeenProjectsAt, setLastSeenProjectsAt] = useState<number | null>(null);

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  // Admin status lives in Firestore at admins/{email}. Security rules only
  // let a signed-in user read their OWN admin doc, so this can't be used to
  // enumerate who else is an admin - see firestore.rules.
  useEffect(() => {
    if (!db || !user?.email) {
      setIsAdmin(false);
      setAdminLoading(false);
      return;
    }

    let cancelled = false;
    setAdminLoading(true);
    getDoc(doc(db, 'admins', user.email))
      .then((snap) => {
        if (!cancelled) setIsAdmin(snap.exists());
      })
      .catch(() => {
        if (!cancelled) setIsAdmin(false);
      })
      .finally(() => {
        if (!cancelled) setAdminLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [user]);

  // Admin-added projects are public content - kept live here (rather than in
  // every page that needs them) so Focus Area pages, the header's
  // notification dot, and the profile page all share one listener.
  useEffect(() => {
    if (!db) return;
    const q = query(collection(db, 'projects'), orderBy('createdAt', 'desc'), limit(200));
    return onSnapshot(q, (snap) => {
      setProjects(
        snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            title: data.title ?? '',
            description: data.description ?? '',
            focusAreaId: data.focusAreaId ?? 'biodiversity-restoration',
            createdAt: typeof data.createdAt?.toMillis === 'function' ? data.createdAt.toMillis() : null,
          } as Project;
        })
      );
    });
  }, []);

  // Per-user notification preferences, at users/{uid}. Defaults to "on" and
  // "nothing seen yet" when no doc exists, matching "initially set to
  // receiving them" - no doc is written until the user actually acts.
  useEffect(() => {
    if (!db || !user) {
      setNotificationsEnabledState(true);
      setLastSeenProjectsAt(null);
      return;
    }
    return onSnapshot(doc(db, 'users', user.uid), (snap) => {
      const data = snap.data();
      setNotificationsEnabledState(data?.notificationsEnabled ?? true);
      setLastSeenProjectsAt(typeof data?.lastSeenProjectsAt?.toMillis === 'function' ? data.lastSeenProjectsAt.toMillis() : null);
    });
  }, [user]);

  const unseenProjects = useMemo(() => {
    if (!user || !notificationsEnabled) return [];
    return projects.filter((p) => p.createdAt !== null && (lastSeenProjectsAt === null || p.createdAt > lastSeenProjectsAt));
  }, [projects, user, notificationsEnabled, lastSeenProjectsAt]);

  const requireAuth = () => {
    if (!auth) {
      throw new Error('Firebase is not configured. Add your VITE_FIREBASE_* keys to .env.local.');
    }
    return auth;
  };

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      configured: isFirebaseConfigured,
      isAdmin,
      adminLoading,
      projects,
      notificationsEnabled,
      unseenProjects,
      signIn: async (email, password) => {
        await signInWithEmailAndPassword(requireAuth(), email, password);
      },
      signUp: async (email, password) => {
        await createUserWithEmailAndPassword(requireAuth(), email, password);
      },
      signInWithGoogle: async () => {
        await signInWithPopup(requireAuth(), googleProvider);
      },
      logOut: async () => {
        await signOut(requireAuth());
      },
      updateDisplayName: async (name: string) => {
        const current = requireAuth().currentUser;
        if (!current) throw new Error('You must be signed in.');
        await updateProfile(current, { displayName: name });
        // updateProfile mutates the existing User object in place, so a
        // fresh object reference is needed for React to pick up the change.
        setUser({ ...current } as User);
      },
      markProjectsSeen: async () => {
        if (!db || !user) return;
        await setDoc(doc(db, 'users', user.uid), { lastSeenProjectsAt: serverTimestamp() }, { merge: true });
      },
      setNotificationsEnabled: async (enabled: boolean) => {
        if (!db || !user) return;
        await setDoc(doc(db, 'users', user.uid), { notificationsEnabled: enabled }, { merge: true });
      },
    }),
    [user, loading, isAdmin, adminLoading, projects, notificationsEnabled, unseenProjects]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
