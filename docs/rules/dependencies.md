# 依存関係とAPI使用例

このドキュメントでは、プロジェクトで使用している外部ライブラリとその使用方法を記録します。

## 更新履歴
- 2025-09-22: 初版作成

## コアライブラリ

### React (v18.3.1)
**用途**: UIライブラリ

**基本的な使用例**:
```tsx
import React, { useState, useEffect } from 'react';

function Component() {
  const [state, setState] = useState(initialValue);

  useEffect(() => {
    // 副作用処理
  }, [dependencies]);

  return <div>Content</div>;
}
```

### Vite (v5.4.2)
**用途**: ビルドツール・開発サーバー

**設定ファイル**: `vite.config.ts`
```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
```

### TypeScript (v5.5.3)
**用途**: 型安全性の提供

**設定ファイル**: `tsconfig.json`, `tsconfig.app.json`

## UI/スタイリング

### Tailwind CSS (v3.4.1)
**用途**: ユーティリティファーストCSS

**設定ファイル**: `tailwind.config.js`
```javascript
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

**よく使うクラス**:
```html
<!-- ボタン -->
<button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
  ボタン
</button>

<!-- カード -->
<div className="bg-white p-6 rounded-xl shadow-lg">
  コンテンツ
</div>

<!-- グリッドレイアウト -->
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <!-- アイテム -->
</div>
```

### Lucide React (v0.344.0)
**用途**: アイコンライブラリ

**使用例**:
```tsx
import { Search, Menu, History, Store, X } from 'lucide-react';

// コンポーネント内で使用
<Search className="h-5 w-5 text-gray-400" />
<Menu className="h-6 w-6" />
```

**よく使用するアイコン**:
- `Search`: 検索
- `Menu`: メニュー
- `History`: 履歴
- `Store`: 店舗
- `X`: 閉じる
- `ShoppingCart`: カート
- `CreditCard`: クレジットカード
- `Smartphone`: モバイル決済
- `DollarSign`: 現金

## 認証ライブラリ

### @azure/msal-browser
**用途**: Azure AD B2C認証のコアライブラリ

**基本設定**:
```typescript
import { PublicClientApplication } from '@azure/msal-browser';

const msalInstance = new PublicClientApplication({
  auth: {
    clientId: 'YOUR_CLIENT_ID',
    authority: 'https://tenant.b2clogin.com/...',
    redirectUri: window.location.origin,
  }
});
```

### @azure/msal-react
**用途**: React向けMSAL統合

**使用例**:
```tsx
import { MsalProvider, useMsal } from '@azure/msal-react';

// プロバイダー
<MsalProvider instance={msalInstance}>
  <App />
</MsalProvider>

// フック使用
const { instance, accounts } = useMsal();
```

**認証フロー**:
1. `loginRedirect()` - リダイレクト方式でログイン
2. `loginPopup()` - ポップアップ方式でログイン
3. `logoutRedirect()` - ログアウト
4. `ssoSilent()` - サイレント認証

## データベース/バックエンド

### Supabase (v2.57.4)
**用途**: BaaS (Backend as a Service)

**初期化**:
```typescript
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseKey);
```

**基本的な操作**:
```typescript
// データ取得
const { data, error } = await supabase
  .from('products')
  .select('*');

// データ挿入
const { error } = await supabase
  .from('transactions')
  .insert({
    receipt_data: receiptData,
    total: total
  });

// データ更新
const { error } = await supabase
  .from('products')
  .update({ stock: newStock })
  .eq('id', productId);

// リアルタイム購読
const subscription = supabase
  .channel('products')
  .on('postgres_changes',
    { event: '*', schema: 'public', table: 'products' },
    (payload) => {
      console.log('変更:', payload);
    }
  )
  .subscribe();
```

## 開発ツール

### ESLint (v9.9.1)
**用途**: コード品質チェック

**設定ファイル**: `eslint.config.js`

**関連プラグイン**:
- `eslint-plugin-react-hooks`: Reactフックのルール
- `eslint-plugin-react-refresh`: HMRの最適化
- `typescript-eslint`: TypeScript用ルール

**実行コマンド**:
```bash
npm run lint
npm run lint -- --fix  # 自動修正
```

### Prettier (v3.6.2)
**用途**: コードフォーマッター

**実行コマンド**:
```bash
npm run prettier -- --write ./src  # 指定ディレクトリのフォーマット
npm run prettier -- --check ./src  # フォーマットチェック
```

**GitHub Actionsでの使用**:
- `.github/workflows/code-formatter.yml` でfeature/**ブランチの自動フォーマット
- コード品質維持とチーム開発での一貫性確保

### PostCSS (v8.4.35)
**用途**: CSSトランスパイル

**設定ファイル**: `postcss.config.js`
```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

## 環境変数

### 開発環境
`.env.local`ファイルに設定:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### アクセス方法
```typescript
const url = import.meta.env.VITE_SUPABASE_URL;
```

## パッケージ管理

### npm スクリプト
```json
{
  "scripts": {
    "dev": "vite",           // 開発サーバー起動
    "build": "vite build",   // 本番ビルド
    "preview": "vite preview", // ビルドプレビュー
    "lint": "eslint ."       // Lint実行
  }
}
```

### 新しいパッケージの追加
```bash
# 本番依存
npm install package-name

# 開発依存
npm install --save-dev package-name

# 型定義
npm install --save-dev @types/package-name
```

## アップデート管理

### パッケージの更新確認
```bash
# 古いパッケージを確認
npm outdated

# パッケージを最新版に更新
npm update

# 特定パッケージの更新
npm install package-name@latest
```

---

*このドキュメントは新しい依存関係が追加される度に更新されます。*