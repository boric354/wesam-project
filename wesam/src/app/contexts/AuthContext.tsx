import { createContext, useContext, useState, useCallback, ReactNode } from 'react';

type Role = 'student' | 'company' | null;

interface AuthUser {
  id?: number;
  name?: string;
  email?: string;
  university?: string;
  [key: string]: unknown;
}

interface AuthContextType {
  user: AuthUser | null;
  role: Role;
  token: string | null;
  isAuthenticated: boolean;
  setAuth: (token: string, user: AuthUser, role: 'student' | 'company') => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function readStorage(): { token: string | null; user: AuthUser | null; role: Role } {
  try {
    const token = localStorage.getItem('auth_token');
    const user = JSON.parse(localStorage.getItem('user_data') || 'null');
    const role = localStorage.getItem('user_role') as Role;
    return { token, user, role };
  } catch {
    return { token: null, user: null, role: null };
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(readStorage);

  const setAuth = useCallback(
    (token: string, user: AuthUser, role: 'student' | 'company') => {
      try {
        localStorage.setItem('auth_token', token);
        localStorage.setItem('user_data', JSON.stringify(user));
        localStorage.setItem('user_role', role);
      } catch {
        // localStorage unavailable
      }
      setState({ token, user, role });
    },
    []
  );

  const logout = useCallback(() => {
    try {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_data');
      localStorage.removeItem('user_role');
    } catch {
      // localStorage unavailable
    }
    setState({ token: null, user: null, role: null });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user: state.user,
        role: state.role,
        token: state.token,
        isAuthenticated: !!state.token,
        setAuth,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
