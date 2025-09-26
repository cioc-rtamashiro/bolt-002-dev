import React, { createContext, useContext, useState, useEffect } from 'react';
import { useMsal } from '@azure/msal-react';
import { AccountInfo } from '@azure/msal-browser';
import { User, UserRole } from '../types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { instance, accounts } = useMsal();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Azure AD B2Cアカウント情報をUserオブジェクトに変換
  const convertToUser = (account: AccountInfo): User => {
    // アカウント情報からロールを判定（カスタムクレームから取得するか、デフォルト値を使用）
    const role: UserRole = account.idTokenClaims?.extension_Role as UserRole || 'staff';

    return {
      id: account.localAccountId || account.homeAccountId,
      username: account.username,
      name: account.name || account.username,
      role: role,
      email: account.username, // B2Cではusernameがメールアドレス
      createdAt: new Date(),
      lastLogin: new Date(),
    };
  };

  // アカウント情報の更新を監視
  useEffect(() => {
    if (accounts.length > 0) {
      const currentAccount = accounts[0];
      const convertedUser = convertToUser(currentAccount);
      setUser(convertedUser);
    } else {
      setUser(null);
    }
    setIsLoading(false);
  }, [accounts]);

  // ログアウト処理
  const logout = () => {
    instance.logoutRedirect({
      postLogoutRedirectUri: window.location.origin,
    });
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: accounts.length > 0,
    isLoading,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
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