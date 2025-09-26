import React, { useEffect } from "react";
import { useMsal } from "@azure/msal-react";
import { InteractionStatus } from "@azure/msal-browser";
import { Store, LogIn, AlertCircle, Loader2 } from "lucide-react";
import { loginRequest } from "../config/authConfig";

function AzureAuth() {
  const { instance, accounts, inProgress, error } = useMsal();

  // ログイン処理
  const handleLogin = () => {
    instance.loginRedirect(loginRequest).catch((error) => {
      console.error("ログインエラー:", error);
    });
  };

  // ポップアップでログイン（代替方法）
  const handleLoginPopup = () => {
    instance.loginPopup(loginRequest).catch((error) => {
      console.error("ログインエラー:", error);
    });
  };

  // 自動ログイン試行
  useEffect(() => {
    if (accounts.length === 0 && inProgress === InteractionStatus.None) {
      // ユーザーが未ログインの場合、サイレント認証を試行
      instance.ssoSilent(loginRequest).catch((error) => {
        console.log("サイレント認証失敗、手動ログインが必要:", error);
      });
    }
  }, [accounts, inProgress, instance]);

  // ローディング中の表示
  if (inProgress === InteractionStatus.Login) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          <Loader2 className="h-12 w-12 text-blue-600 animate-spin mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900">認証中...</h2>
          <p className="text-gray-600 mt-2">Azure AD B2Cで認証しています</p>
        </div>
      </div>
    );
  }

  // 認証済みの場合は何も表示しない（App.tsxで処理）
  if (accounts.length > 0) {
    return null;
  }

  // ログイン画面
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        {/* ヘッダー */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-6">
          <div className="flex items-center justify-center">
            <div className="bg-white/10 p-3 rounded-full backdrop-blur-sm">
              <Store className="h-10 w-10 text-white" />
            </div>
          </div>
          <h1 className="text-center text-2xl font-bold text-white mt-4">
            POSシステム
          </h1>
          <p className="text-center text-blue-100 text-sm mt-2">
            業務アカウントでログインしてください
          </p>
        </div>

        {/* ログインセクション */}
        <div className="p-8">
          {/* エラーメッセージ */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-red-800">認証エラー</p>
                <p className="text-sm text-red-700 mt-1">
                  {error.errorCode}: {error.errorMessage}
                </p>
              </div>
            </div>
          )}

          <div className="space-y-4">
            {/* メインログインボタン（リダイレクト） */}
            <button
              onClick={handleLogin}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 px-4 rounded-lg font-medium hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
            >
              <LogIn className="h-5 w-5" />
              Azure AD B2Cでログイン
            </button>

            {/* 代替ログインボタン（ポップアップ） */}
            <button
              onClick={handleLoginPopup}
              className="w-full bg-white border-2 border-gray-300 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all"
            >
              ポップアップでログイン
            </button>
          </div>

          {/* 説明文 */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="text-sm font-medium text-gray-900 mb-2">
              ログイン方法
            </h3>
            <ul className="text-xs text-gray-600 space-y-1">
              <li>• 組織のAzure ADアカウントを使用してログインします</li>
              <li>• 初回ログイン時は管理者の承認が必要な場合があります</li>
              <li>
                • パスワードを忘れた場合は、IT管理者にお問い合わせください
              </li>
            </ul>
          </div>

          {/* 環境情報（開発時のみ表示） */}
          {import.meta.env.DEV && (
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <p className="text-xs text-gray-500">
                <span className="font-medium">環境:</span> 開発環境
              </p>
              <p className="text-xs text-gray-500">
                <span className="font-medium">Authority:</span>{" "}
                devnisshin.b2clogin.com
              </p>
              <p className="text-xs text-gray-500">
                <span className="font-medium">ポリシー:</span>{" "}
                B2C_1_nisshin-signin
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AzureAuth;
