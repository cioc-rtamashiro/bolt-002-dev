import { Configuration, LogLevel } from "@azure/msal-browser";

/**
 * Azure AD B2C 認証設定
 * 環境変数から設定を読み込む
 */
export const b2cPolicies = {
  names: {
    signUpSignIn: "B2C_1_nisshin-signin",
    editProfile: "B2C_1_edit_profile",
    passwordReset: "B2C_1_password_reset",
  },
  authorities: {
    signUpSignIn: {
      authority:
        "https://devnisshin.b2clogin.com/devnisshin.onmicrosoft.com/B2C_1_nisshin-signin",
    },
    editProfile: {
      authority:
        "https://devnisshin.b2clogin.com/devnisshin.onmicrosoft.com/B2C_1_edit_profile",
    },
    passwordReset: {
      authority:
        "https://devnisshin.b2clogin.com/devnisshin.onmicrosoft.com/B2C_1_password_reset",
    },
  },
  authorityDomain: "devnisshin.b2clogin.com",
};

// MSAL設定
export const msalConfig: Configuration = {
  auth: {
    clientId: import.meta.env.VITE_AZURE_CLIENT_ID || "YOUR_CLIENT_ID", // Azure AD B2CのアプリケーションID
    authority: b2cPolicies.authorities.signUpSignIn.authority,
    knownAuthorities: [b2cPolicies.authorityDomain],
    redirectUri: window.location.origin, // 現在のオリジンをリダイレクトURIとして使用
    postLogoutRedirectUri: window.location.origin,
    navigateToLoginRequestUrl: false,
  },
  cache: {
    cacheLocation: "localStorage", // キャッシュの保存場所
    storeAuthStateInCookie: true, // IE11またはEdgeでの問題を回避
  },
  system: {
    loggerOptions: {
      loggerCallback: (level, message, containsPii) => {
        if (containsPii) {
          return;
        }
        switch (level) {
          case LogLevel.Error:
            console.error(message);
            return;
          case LogLevel.Info:
            console.info(message);
            return;
          case LogLevel.Verbose:
            console.debug(message);
            return;
          case LogLevel.Warning:
            console.warn(message);
            return;
          default:
            return;
        }
      },
      logLevel: LogLevel.Warning,
    },
  },
};

// APIのスコープ
export const apiScopes = {
  read: "https://devnisshin.onmicrosoft.com/api/read",
  write: "https://devnisshin.onmicrosoft.com/api/write",
};

// ログインリクエストの設定
export const loginRequest = {
  scopes: ["openid", "profile", "offline_access"],
};

// サイレントトークン取得の設定
export const silentRequest = {
  scopes: ["openid", "profile"],
  forceRefresh: false,
};

// グラフAPIの設定（必要に応じて）
export const graphConfig = {
  graphMeEndpoint: "https://graph.microsoft.com/v1.0/me",
};
