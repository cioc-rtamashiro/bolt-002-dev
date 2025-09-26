# トラブルシューティングガイド

このドキュメントでは、開発中に遭遇したエラーと解決策を記録します。

## 更新履歴
- 2025-09-22: 初版作成

## 一般的な問題と解決策

### GitHub Actions関連

#### 問題: Prettierコマンドが見つからない
**症状**:
- GitHub Actionsでprettierを実行時に`prettier: command not found`

**解決策**:
1. package.jsonに`prettier`パッケージを追加:
```bash
npm install prettier
```

2. package.jsonにprettierスクリプトを追加:
```json
{
  "scripts": {
    "prettier": "prettier"
  }
}
```

3. ワークフローで正しいディレクトリパスを指定:
```yaml
- name: Prettier
  run: npm run prettier -- --write ./src
```

#### 問題: ワークフローがトリガーされない
**症状**:
- コードをプッシュしてもGitHub Actionsが実行されない

**解決策**:
1. ワークフローファイルの構文をチェック
2. トリガー条件を確認:
```yaml
on:
  push:
    branches: [ develop, 'feature/**' ]
```

3. ブランチ名パターンが正しいか確認

### セキュリティ監査関連

#### 問題: npm audit で脆弱性が検出される
**症状**:
- `npm audit` で moderate/high severity の警告

**解決策**:
1. 自動修正を試す:
```bash
npm audit fix
```

2. 破壊的変更を含む修正（注意）:
```bash
npm audit fix --force
```

3. 個別パッケージ更新:
```bash
npm update package-name
```

#### 残存する脆弱性
現在の既知の問題：
- **esbuild ≤0.24.2**: Vite 7への更新が必要（破壊的変更）
- 開発環境のみの影響で、本番環境への影響は限定的

**対応方針**:
- 定期的なセキュリティ監査実施
- 依存関係の段階的更新
- 重要度に応じた優先順位付け

#### 脆弱性の除外設定
中程度以下の脆弱性を監査から除外するには：

1. **.npmrc**での設定:
```
audit-level=high
```

2. **package.json**でのスクリプト定義:
```json
{
  "scripts": {
    "audit": "npm audit --audit-level=high"
  }
}
```

3. **GitHub Actions**でのレベル設定:
```yaml
- name: Run security audit
  run: npm audit --audit-level=high
```

これにより、高重要度以上の脆弱性のみをチェックし、CI/CDパイプラインが正常に実行されます。

### npm関連

#### 問題: `npm install`が失敗する
**症状**:
- パッケージのインストール中にエラーが発生

**解決策**:
```bash
# キャッシュをクリア
npm cache clean --force

# node_modulesとpackage-lock.jsonを削除
rm -rf node_modules package-lock.json

# 再インストール
npm install
```

### Vite関連

#### 問題: 開発サーバーが起動しない
**症状**:
- `npm run dev`でエラーが発生

**解決策**:
1. ポート5173が使用中でないか確認
2. 別のポートで起動:
```bash
npm run dev -- --port 3000
```

#### 問題: HMR（Hot Module Replacement）が動作しない
**症状**:
- ファイル変更が自動反映されない

**解決策**:
- `vite.config.ts`でHMRの設定を確認
- ブラウザのキャッシュをクリア

### TypeScript関連

#### 問題: 型エラーが発生
**症状**:
- `Type 'X' is not assignable to type 'Y'`

**解決策**:
1. 型定義を確認し、正しい型を使用
2. 必要に応じて型アサーションを使用:
```typescript
const value = data as ExpectedType;
```

#### 問題: モジュールが見つからない
**症状**:
- `Cannot find module 'xxx'`

**解決策**:
```bash
# 型定義パッケージをインストール
npm install --save-dev @types/package-name
```

### React関連

#### 問題: 無限レンダリングループ
**症状**:
- コンポーネントが無限に再レンダリングされる

**解決策**:
- `useEffect`の依存配列を確認
- オブジェクトや配列を依存配列に直接入れない

```typescript
// 悪い例
useEffect(() => {
  // 処理
}, [{ key: value }]); // 毎回新しいオブジェクト

// 良い例
useEffect(() => {
  // 処理
}, [value]); // プリミティブ値
```

#### 問題: ステートの更新が反映されない
**症状**:
- `setState`を呼んでも画面が更新されない

**解決策**:
```typescript
// 悪い例 - 直接変更
state.items.push(newItem);
setState(state);

// 良い例 - 新しいオブジェクトを作成
setState({
  ...state,
  items: [...state.items, newItem]
});
```

### Tailwind CSS関連

#### 問題: スタイルが適用されない
**症状**:
- Tailwindクラスを追加してもスタイルが反映されない

**解決策**:
1. `tailwind.config.js`のcontentパスを確認
2. クラス名のタイポをチェック
3. 開発サーバーを再起動

### ESLint関連

#### 問題: Lintエラーが発生
**症状**:
- `npm run lint`でエラー

**解決策**:
```bash
# 自動修正を試す
npm run lint -- --fix

# 特定のルールを無効化（必要な場合のみ）
// eslint-disable-next-line rule-name
```

## ブラウザ関連

### localStorage関連

#### 問題: データが保存されない
**症状**:
- localStorageに保存したデータが消える

**解決策**:
- プライベートブラウジングモードでないか確認
- localStorageの容量制限（約5-10MB）を超えていないか確認

### CORS関連

#### 問題: APIリクエストがブロックされる
**症状**:
- `CORS policy`エラー

**解決策**:
- 開発環境では`vite.config.ts`でプロキシ設定:
```typescript
export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      }
    }
  }
});
```

## パフォーマンス関連

### 問題: アプリケーションが重い
**症状**:
- レンダリングが遅い
- 操作に遅延がある

**解決策**:
1. React DevToolsのProfilerで確認
2. 不要な再レンダリングを防ぐ:
   - `React.memo`を使用
   - `useMemo`、`useCallback`を活用
3. 大きなリストには仮想スクロールを検討

---

*このドキュメントは新しいエラーと解決策で随時更新されます。*