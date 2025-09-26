# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## プロジェクト概要

Vite + React + TypeScript で構築されたカフェ向けPOSレジシステム。Azure AD B2C認証を実装し、商品選択、カート管理、複数決済方法対応、取引履歴管理機能を提供。データはローカルストレージに保存。

## 開発コマンド

```bash
# 依存パッケージのインストール
npm install

# 開発サーバー起動 (http://localhost:5173)
npm run dev

# 本番ビルド
npm run build

# ビルドのプレビュー
npm run preview

# ESLintによるコード検査
npm run lint
```

## アーキテクチャ

### 認証システム
- **Azure AD B2C**: MSAL (Microsoft Authentication Library) を使用
- `config/authConfig.ts`: Azure B2C設定（Authority、ClientID、ポリシー）
- `components/AzureAuth.tsx`: Azure B2Cログイン画面
- `contexts/AuthContext.tsx`: 認証状態管理コンテキスト
- `main.tsx`: MSALProviderでアプリケーションをラップ

### コンポーネント構成
- `App.tsx`: メインアプリケーション。認証状態管理、POSシステム全体の制御
- `components/ProductGrid.tsx`: 商品一覧グリッド表示
- `components/Cart.tsx`: カート内商品と合計金額表示
- `components/PaymentModal.tsx`: 決済方法選択モーダル（現金/クレジット/デビット/モバイル）
- `components/Receipt.tsx`: レシート表示モーダル
- `components/TransactionHistory.tsx`: 取引履歴一覧

### データフロー
- 商品データは `src/data/products.ts` でハードコード
- カート状態は `App.tsx` の state で管理
- 取引履歴は localStorage に保存・復元
- 在庫管理は商品購入時に自動更新

### 型定義（`src/types/index.ts`）
- `Product`: 商品情報（id, name, price, category, image, stock）
- `CartItem`: カート内商品（product, quantity）
- `Receipt`: レシート情報（items, subtotal, tax, total, paymentMethod等）
- `Transaction`: 取引履歴（id, receipt, timestamp）
- `PaymentMethod`: 決済方法（'cash' | 'credit' | 'debit' | 'mobile'）

### ユーティリティ（`src/utils/calculations.ts`）
- `calculateSubtotal`: 小計計算
- `calculateTax`: 税額計算（10%）
- `calculateTotal`: 合計金額計算
- `generateReceiptId`: レシートID生成

## 📚 ドキュメント自動更新システム

このプロジェクトでは、開発中に得られた知識を体系的に管理し、既存ドキュメントに反映させるシステムを採用しています。

### 参照すべきドキュメント

作業開始時に必ず以下のドキュメントを確認してください：

- `CLAUDE.md` - Claude Code用ガイドライン（このファイル）
- `README.md` - プロジェクト概要
- `docs/rules/patterns.md` - 実装パターンとベストプラクティス
- `docs/rules/troubleshooting.md` - トラブルシューティングガイド
- `docs/rules/dependencies.md` - 依存関係とAPI使用例
- `docs/rules/remote-integration.md` - Git操作、GitHub Actions、PR/Issueテンプレート
- `docs/history/` - 更新履歴（作成予定）

### 更新ルール

#### 提案タイミング
以下の状況で、ドキュメント更新を提案してください：

1. **エラーや問題を解決した時**
2. **効率的な実装パターンを発見した時**
3. **新しいAPI/ライブラリの使用方法を確立した時**
4. **既存ドキュメントの情報が古い/不正確だと判明した時**
5. **頻繁に参照される情報を発見した時**
6. **コードレビューの修正を終わらせた時**

#### 提案フォーマット
```
💡 ドキュメント更新の提案： [状況の説明]
【更新内容】 [具体的な追加/修正内容]
【更新候補】
[ファイルパス1] - [理由]
[ファイルパス2] - [理由]
新規ファイル作成 - [理由]
どこに追加しますか？（番号を選択 or skip）
```

#### 承認プロセス
1. ユーザーが更新先を選択
2. 実際の更新内容をプレビュー表示
3. ユーザーが最終承認（yes/edit/no）
4. 承認後、ファイルを更新

### 既存ドキュメントとの連携

- 既存の記載形式やスタイルを踏襲すること
- 関連する既存内容がある場合は参照を明記すること
- 日付（YYYY-MM-DD形式）を含めて更新履歴を残すこと

### 重要な制約

1. **ユーザーの承認なしにファイルを更新しない**
2. **既存の内容を削除・変更せず、追加のみ行う**
3. **機密情報（APIキー、パスワード等）は記録しない**
4. **プロジェクトの慣習やスタイルガイドに従う**

### ドキュメントの分割管理

CLAUDE.mdが肥大化することを防ぐため、以下の基準で適切にファイルを分割してください：

- **100行を超えた場合**: 関連する内容を別ファイルに分離することを提案
- **推奨される分割方法**:
  - `docs/rules/update-system.md` - 更新システムのルール
  - `docs/rules/project-specific.md` - プロジェクト固有の設定
  - `docs/rules/references.md` - 参照すべきドキュメントのリスト
- **CLAUDE.mdには概要とリンクのみ残す**: 詳細は個別ファイルへ