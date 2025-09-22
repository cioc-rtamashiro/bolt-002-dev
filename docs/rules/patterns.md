# 実装パターンとベストプラクティス

このドキュメントでは、プロジェクトで確立された実装パターンとベストプラクティスを記録します。

## 更新履歴
- 2025-09-22: 初版作成

## コンポーネントパターン

### 基本的なコンポーネント構造
```tsx
// 型定義をインポート
import { ComponentProps } from './types';

// コンポーネント定義
function ComponentName({ prop1, prop2 }: ComponentProps) {
  // ステート管理
  const [state, setState] = useState<Type>(initialValue);

  // 副作用処理
  useEffect(() => {
    // 処理
  }, [dependencies]);

  // イベントハンドラー
  const handleEvent = () => {
    // 処理
  };

  // レンダリング
  return (
    <div className="tailwind-classes">
      {/* JSX */}
    </div>
  );
}

export default ComponentName;
```

## ステート管理パターン

### ローカルステート
- 単一コンポーネント内で完結するステートは`useState`を使用
- 複数のコンポーネントで共有する場合は親コンポーネントでステート管理

### データの永続化
- `localStorage`を使用してブラウザにデータを保存
- 保存時はJSON形式に変換、読み込み時はパース処理を行う

例：
```typescript
// 保存
localStorage.setItem('key', JSON.stringify(data));

// 読み込み
const savedData = localStorage.getItem('key');
if (savedData) {
  const parsed = JSON.parse(savedData);
}
```

## スタイリングパターン

### Tailwind CSSの使用
- ユーティリティファーストのアプローチを採用
- レスポンシブデザインには`lg:`、`md:`プレフィックスを使用
- ホバーやフォーカス状態には`hover:`、`focus:`を使用

### よく使用するクラス
```css
/* ボタン */
className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"

/* カード */
className="bg-white p-6 rounded-xl shadow-lg"

/* グリッド */
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
```

## 型定義パターン

### インターフェース定義
- 基本的な型は`src/types/index.ts`に集約
- コンポーネント固有の型はコンポーネントファイル内に定義

### 型のエクスポート/インポート
```typescript
// types/index.ts
export interface Product {
  id: string;
  name: string;
  price: number;
}

// コンポーネントでの使用
import { Product } from '../types';
```

## エラーハンドリング

### try-catchパターン
```typescript
try {
  // 処理
} catch (error) {
  console.error('エラーメッセージ:', error);
  // ユーザーへの通知
}
```

## パフォーマンス最適化

### メモ化
- 計算コストの高い処理には`useMemo`を使用
- コールバック関数には`useCallback`を使用

### 条件付きレンダリング
```tsx
{condition && <Component />}
{condition ? <ComponentA /> : <ComponentB />}
```

---

*このドキュメントは開発中に発見された新しいパターンで随時更新されます。*