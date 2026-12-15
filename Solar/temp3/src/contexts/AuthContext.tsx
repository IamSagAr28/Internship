import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// ─── Types ───────────────────────────────────────────────────────────────────

export type UserRole = 'admin' | 'marketer' | 'telecaller';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  region?: string; // only for marketers / telecallers
}

interface AuthContextType {
  user: AuthUser | null;
  isLoading: boolean;
  loginAdmin: (email: string, password: string) => boolean;
  loginMarketer: (email: string, password: string, marketers: any[]) => boolean;
  loginTelecaller: (email: string, password: string, telecallers: any[]) => boolean;
  logout: () => void;
  isAdmin: boolean;
  isMarketer: boolean;
  isTelecaller: boolean;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const ADMIN_CREDENTIALS = {
  email: 'admin@kriishsolar.com',
  password: 'Admin@2024',
  id: 'main-admin',
  name: 'Main Administrator',
  role: 'admin' as UserRole,
};

const AUTH_STORAGE_KEY = 'ks_auth_user';

// ─── Context ──────────────────────────────────────────────────────────────────

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const stored = localStorage.getItem(AUTH_STORAGE_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  }, [user]);

  const loginAdmin = (email: string, password: string): boolean => {
    setIsLoading(true);
    const ok = email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password;
    if (ok) {
      setUser({
        id: ADMIN_CREDENTIALS.id,
        name: ADMIN_CREDENTIALS.name,
        email: ADMIN_CREDENTIALS.email,
        role: 'admin',
      });
    }
    setIsLoading(false);
    return ok;
  };

  const loginMarketer = (email: string, password: string, marketers: any[]): boolean => {
    setIsLoading(true);
    const found = marketers.find(
      (m) => m.email === email && m.password === password && m.status === 'active'
    );
    if (found) {
      setUser({
        id: found.id,
        name: found.name,
        email: found.email,
        role: 'marketer',
        region: found.region,
      });
    }
    setIsLoading(false);
    return !!found;
  };

  const loginTelecaller = (email: string, password: string, telecallers: any[]): boolean => {
    setIsLoading(true);
    const found = telecallers.find(
      (t) => t.email === email && t.password === password && t.status === 'active'
    );
    if (found) {
      setUser({
        id: found.id,
        name: found.name,
        email: found.email,
        role: 'telecaller',
        region: found.region,
      });
    }
    setIsLoading(false);
    return !!found;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      isLoading,
      loginAdmin,
      loginMarketer,
      loginTelecaller,
      logout,
      isAdmin: user?.role === 'admin',
      isMarketer: user?.role === 'marketer',
      isTelecaller: user?.role === 'telecaller',
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}

// Export admin email for hint display
export { ADMIN_CREDENTIALS };
