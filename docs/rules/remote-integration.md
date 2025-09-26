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

### 現在のワークフロー構成

#### 1. CI ワークフロー（`.github/workflows/ci.yml`）
**実行タイミング**: 
- develop、feature/** ブランチへのプッシュ
- main、develop ブランチへのPR
**ジョブ内容**:
- **test**: ESLint実行、ビルド確認、成果物のアップロード
- **security**: セキュリティ監査（npm audit）
- **type-check**: TypeScript型チェック

#### 2. デプロイワークフロー（`.github/workflows/deploy.yml`）
**実行タイミング**: vタグのプッシュのみ
**ジョブ内容**:
- Azure Static Web Apps への本番デプロイ
- GitHub Release の自動作成

#### 3. Azure Static Web Apps（`.github/workflows/azure-static-web-apps-prod.yml`）
**実行タイミング**: Pull Request（開く、同期、再オープン、クローズ）
**機能**: 
- PR用の固定ステージング環境デプロイ（`deployment_environment: "staging"`）
- URL: `<app-name>-staging.<region>.azurestaticapps.net`
- PR クローズ時の環境クリーンアップ

#### 4. コードフォーマッター（`.github/workflows/code-formatter.yml`）
**実行タイミング**: feature/**, vk/** ブランチへのプッシュ、手動実行
**機能**: 自動的なコードフォーマット実行と自動コミット

### デプロイ戦略

#### リリースフロー
1. **開発**: feature/**, develop ブランチで CI 実行
2. **レビュー**: main/develop へのPRでCI実行 + プレビュー環境デプロイ
3. **リリース**: vタグプッシュで本番デプロイ + GitHub Release作成

#### ブランチとトリガーの分離
- **CI**: 開発ブランチでの品質チェック
- **プレビュー**: PR作成時の動作確認環境
- **本番デプロイ**: リリースタグのみで実行（手動制御）

### ワークフローのベストプラクティス

#### セキュリティ
```yaml
# Secretsの使用例
- name: Deploy
  env:
    API_TOKEN: ${{ secrets.API_TOKEN }}
  run: deploy-script.sh
```

#### 並列実行
```yaml
jobs:
  test:
    strategy:
      matrix:
        node-version: [18, 20]
        os: [ubuntu-latest, windows-latest]
```

#### 条件付き実行
```yaml
- name: Deploy to production
  if: startsWith(github.ref, 'refs/tags/v')
  run: npm run deploy
```

## GitHubの便利な機能

### Issue テンプレート
作成済みのテンプレート:
- `.github/ISSUE_TEMPLATE/bug_report.md` - バグレポート用
- `.github/ISSUE_TEMPLATE/feature_request.md` - 機能要求用

### Pull Request テンプレート
- `.github/pull_request_template.md` - PR作成時の標準テンプレート
- 動作確認チェックリスト、関連Issue、レビュアーへのお願いを含む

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