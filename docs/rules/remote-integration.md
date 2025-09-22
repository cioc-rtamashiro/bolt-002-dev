# リモートリポジトリ連携

このドキュメントでは、Git操作のベストプラクティス、ブランチ戦略、PR/MRテンプレート、CI/CD設定等を記録します。

## 更新履歴
- 2025-09-22: 初版作成

## Git基本設定

### 初期設定
```bash
# ユーザー情報設定
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# 改行コード自動変換の無効化（推奨）
git config --global core.autocrlf false

# デフォルトブランチ名の設定
git config --global init.defaultBranch main
```

## ブランチ戦略

### ブランチ命名規則
- `main`: 本番環境用ブランチ
- `develop`: 開発用統合ブランチ
- `feature/機能名`: 新機能開発
- `bugfix/修正内容`: バグ修正
- `hotfix/緊急修正`: 本番環境の緊急修正
- `release/バージョン`: リリース準備

### ブランチ作成と切り替え
```bash
# 新しいブランチを作成して切り替え
git checkout -b feature/new-feature

# 既存ブランチへの切り替え
git checkout develop

# リモートブランチを元にローカルブランチ作成
git checkout -b feature/new-feature origin/feature/new-feature
```

## コミットルール

### コミットメッセージ規約（Conventional Commits）
```
<type>(<scope>): <subject>

<body>

<footer>
```

**タイプ**:
- `feat`: 新機能
- `fix`: バグ修正
- `docs`: ドキュメント変更
- `style`: コードスタイル変更（フォーマット等）
- `refactor`: リファクタリング
- `test`: テスト追加・修正
- `chore`: ビルドプロセスや補助ツールの変更

**例**:
```bash
git commit -m "feat(cart): 商品の複数選択機能を追加"
git commit -m "fix(payment): 決済処理のエラーハンドリングを修正"
git commit -m "docs: README.mdにセットアップ手順を追加"
```

## Pull Request / Merge Request

### PRテンプレート（`.github/pull_request_template.md`）
```markdown
## 概要
<!-- 変更の概要を記載 -->

## 変更内容
<!-- 詳細な変更内容を記載 -->
-
-
-

## 動作確認
<!-- テスト内容や確認手順を記載 -->
- [ ] 開発環境での動作確認
- [ ] エラーハンドリングの確認
- [ ] レスポンシブデザインの確認

## スクリーンショット
<!-- 必要に応じてUIの変更前後を添付 -->

## 関連Issue
<!-- 関連するIssue番号を記載 -->
Closes #

## チェックリスト
- [ ] コードレビューの準備完了
- [ ] テストを追加/更新した
- [ ] ドキュメントを更新した
- [ ] Lintエラーがない
```

### レビュープロセス
1. PRを作成
2. 自動テストの実行を確認
3. レビュアーを指定
4. フィードバックに対応
5. 承認後マージ

## リモート操作

### リモートリポジトリの管理
```bash
# リモートリポジトリの確認
git remote -v

# リモートリポジトリの追加
git remote add origin https://github.com/username/repo.git

# リモートリポジトリの変更
git remote set-url origin https://github.com/username/new-repo.git

# リモートブランチの確認
git branch -r
```

### プッシュとプル
```bash
# 現在のブランチをプッシュ
git push origin feature/new-feature

# 初回プッシュ（上流ブランチ設定）
git push -u origin feature/new-feature

# 強制プッシュ（注意して使用）
git push --force-with-lease origin feature/new-feature

# リモートの変更を取得
git fetch origin

# リモートの変更を取得してマージ
git pull origin main
```

## マージ戦略

### マージ方法
```bash
# 通常のマージ（マージコミット作成）
git merge feature/new-feature

# Fast-forwardマージ
git merge --ff-only feature/new-feature

# Squash マージ（コミットをまとめる）
git merge --squash feature/new-feature

# リベース
git rebase main
```

### コンフリクト解決
```bash
# コンフリクトが発生した場合
1. コンフリクトファイルを編集
2. git add <resolved-files>
3. git commit（マージの場合）
   または git rebase --continue（リベースの場合）

# マージ/リベースを中止
git merge --abort
git rebase --abort
```

## GitHub Actions CI/CD

### 基本的なワークフロー（`.github/workflows/ci.yml`）
```yaml
name: CI

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
    - uses: actions/checkout@v3

    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '20'
        cache: 'npm'

    - name: Install dependencies
      run: npm ci

    - name: Run linter
      run: npm run lint

    - name: Run tests
      run: npm test

    - name: Build
      run: npm run build
```

### デプロイワークフロー（`.github/workflows/deploy.yml`）
```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest

    steps:
    - uses: actions/checkout@v3

    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '20'
        cache: 'npm'

    - name: Install dependencies
      run: npm ci

    - name: Build
      run: npm run build

    - name: Deploy to hosting service
      env:
        DEPLOY_TOKEN: ${{ secrets.DEPLOY_TOKEN }}
      run: |
        # デプロイコマンド
        echo "Deploying to production..."
```

## GitHubの便利な機能

### Issue テンプレート（`.github/ISSUE_TEMPLATE/bug_report.md`）
```markdown
---
name: バグレポート
about: バグの報告
title: '[BUG] '
labels: bug
assignees: ''
---

## バグの概要

## 再現手順
1.
2.
3.

## 期待される動作

## 実際の動作

## スクリーンショット

## 環境
- OS:
- ブラウザ:
- バージョン:
```

### 保護ブランチルール
GitHub設定で以下を設定:
- mainブランチへの直接プッシュを禁止
- PRのレビュー必須
- CIテストのパス必須
- ブランチを最新に保つ

## トラブルシューティング

### よくある問題

#### リモートとローカルの差分確認
```bash
git fetch origin
git diff HEAD origin/main
```

#### 誤ったコミットの取り消し
```bash
# 直前のコミットを取り消し（変更は保持）
git reset --soft HEAD~1

# 直前のコミットを完全に取り消し
git reset --hard HEAD~1
```

#### 特定のコミットを別ブランチに移動
```bash
# cherry-pick
git cherry-pick <commit-hash>
```

---

*このドキュメントはチーム開発のベストプラクティスで随時更新されます。*