# POS System - bolt-pos002

## 概要
Azure AD B2C認証を実装したカフェ向けPOSレジシステム

## 技術スタック
- **フロントエンド**: React + TypeScript + Vite
- **スタイリング**: Tailwind CSS
- **認証**: Azure AD B2C (MSAL)
- **状態管理**: React Hooks
- **アイコン**: Lucide React

## セットアップ

### 1. 依存パッケージのインストール
```bash
npm install
```

### 2. 環境変数の設定
`.env`ファイルを作成し、Azure AD B2CのクライアントIDを設定：
```env
VITE_AZURE_CLIENT_ID=your_client_id_here
```

### 3. 開発サーバーの起動
```bash
npm run dev
```

## Azure AD B2C設定

### 認証エンドポイント
- **Authority**: `https://devnisshin.b2clogin.com/devnisshin.onmicrosoft.com/B2C_1_nisshin-signin`
- **ドメイン**: `devnisshin.b2clogin.com`
- **ポリシー**: `B2C_1_nisshin-signin`

### 必要な設定
1. Azure AD B2CテナントでアプリケーションIDを取得
2. リダイレクトURIを設定（開発: `http://localhost:5173`）
3. 暗黙的フロー（IDトークン/アクセストークン）を有効化

## 主な機能
- Azure AD B2C認証
- 商品管理・在庫管理
- カート機能
- 複数決済方法（現金/クレジット/デビット/モバイル）
- 取引履歴管理
- レシート発行

## 開発コマンド
```bash
npm run dev      # 開発サーバー起動
npm run build    # 本番ビルド
npm run preview  # ビルドプレビュー
npm run lint     # ESLint実行
npm run prettier # コードフォーマット
```

## デプロイメント

### ステージング環境
Pull Request作成時に自動で固定ステージング環境にデプロイされます：
- **URL**: `<your-app-name>-staging.<region>.azurestaticapps.net`
- **更新**: PRの変更時に自動更新

### 本番環境
mainブランチへのマージ後、タグ付きリリース時に本番環境にデプロイされます。