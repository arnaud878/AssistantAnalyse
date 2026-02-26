import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Types d'authentification
export type AuthType = 'google' | 'admin' | null;

// Interface pour les informations utilisateur
export interface UserInfo {
  name: string;
  email: string;
  picture?: string;
  authType: AuthType;
}

// Interface pour le contexte d'authentification
interface AuthContextType {
  isAuthenticated: boolean;
  user: UserInfo | null;
  authType: AuthType;
  loginWithGoogle: (credential: string) => void;
  loginWithAdmin: (login: string, password: string) => boolean;
  logout: () => void;
}

// Créer le contexte
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Provider du contexte
interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [user, setUser] = useState<UserInfo | null>(null);
  const [authType, setAuthType] = useState<AuthType>(null);

  // Charger l'état d'authentification depuis sessionStorage au démarrage
  useEffect(() => {
    const storedAuth = sessionStorage.getItem('authData');
    if (storedAuth) {
      try {
        const authData = JSON.parse(storedAuth);
        const expiresAt = authData.expiresAt;
        
        // Vérifier si la session n'a pas expiré
        if (expiresAt && Date.now() < expiresAt) {
          setIsAuthenticated(true);
          setUser(authData.user);
          setAuthType(authData.authType);
        } else {
          // Session expirée, nettoyer
          sessionStorage.removeItem('authData');
        }
      } catch (error) {
        console.error('Error loading auth data:', error);
        sessionStorage.removeItem('authData');
      }
    }
  }, []);

  // Connexion avec Google OAuth
  const loginWithGoogle = (credential: string) => {
    try {
      // Décoder le JWT token de Google
      const base64Url = credential.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );

      const payload = JSON.parse(jsonPayload);

      const userInfo: UserInfo = {
        name: payload.name || payload.email,
        email: payload.email,
        picture: payload.picture,
        authType: 'google',
      };

      // Sauvegarder dans sessionStorage avec expiration (1 heure)
      const authData = {
        user: userInfo,
        authType: 'google',
        expiresAt: Date.now() + 60 * 60 * 1000, // 1 heure
      };

      sessionStorage.setItem('authData', JSON.stringify(authData));

      setIsAuthenticated(true);
      setUser(userInfo);
      setAuthType('google');
    } catch (error) {
      console.error('Error decoding Google credential:', error);
      throw new Error('Failed to authenticate with Google');
    }
  };

  // Connexion avec identifiants admin
  const loginWithAdmin = (login: string, password: string): boolean => {
    const adminLogin = import.meta.env.VITE_ADMIN_LOGIN;
    const adminPassword = import.meta.env.VITE_ADMIN_PASSWORD;

    if (login === adminLogin && password === adminPassword) {
      const userInfo: UserInfo = {
        name: 'Administrateur',
        email: 'admin@demo.local',
        authType: 'admin',
      };

      // Sauvegarder dans sessionStorage avec expiration (1 heure)
      const authData = {
        user: userInfo,
        authType: 'admin',
        expiresAt: Date.now() + 60 * 60 * 1000, // 1 heure
      };

      sessionStorage.setItem('authData', JSON.stringify(authData));

      setIsAuthenticated(true);
      setUser(userInfo);
      setAuthType('admin');
      return true;
    }

    return false;
  };

  // Déconnexion
  const logout = () => {
    sessionStorage.removeItem('authData');
    setIsAuthenticated(false);
    setUser(null);
    setAuthType(null);
  };

  const value: AuthContextType = {
    isAuthenticated,
    user,
    authType,
    loginWithGoogle,
    loginWithAdmin,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Hook personnalisé pour utiliser le contexte
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

