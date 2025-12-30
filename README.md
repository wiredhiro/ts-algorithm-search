# TypeScript 探索アルゴリズム サンプル

TypeScriptで実装された主要な探索アルゴリズムのサンプル集です。

## アルゴリズム一覧

| アルゴリズム | 時間計算量 | 特徴 |
|------------|----------|------|
| 線形探索 (Linear Search) | O(n) | ソート不要、単純 |
| 二分探索 (Binary Search) | O(log n) | ソート済み配列が必要 |
| 深さ優先探索 (DFS) | O(V + E) | メモリ効率が良い |
| 幅優先探索 (BFS) | O(V + E) | 最短経路を保証 |

## セットアップ

```bash
npm install
```

## 実行

```bash
# 開発モード（ts-node）
npm run dev

# ビルド後に実行
npm run build
npm start
```

## ファイル構成

```
src/
├── linearSearch.ts  # 線形探索
├── binarySearch.ts  # 二分探索
├── dfs.ts           # 深さ優先探索
├── bfs.ts           # 幅優先探索
└── index.ts         # 使用例・エントリーポイント
```

## 使用例

### 線形探索

```typescript
import { linearSearch, linearSearchAll, linearSearchBy } from "./linearSearch";

const numbers = [4, 2, 7, 1, 9, 3];

// 基本的な探索
linearSearch(numbers, 7);  // 2（インデックス）
linearSearch(numbers, 10); // -1（見つからない）

// 全ての一致を取得
linearSearchAll([1, 2, 3, 2, 4, 2], 2); // [1, 3, 5]

// 条件関数で探索
const users = [
  { id: 1, name: "Alice", age: 25 },
  { id: 2, name: "Bob", age: 30 },
];
linearSearchBy(users, user => user.age > 28); // { id: 2, name: "Bob", age: 30 }
```

### 二分探索

```typescript
import { binarySearch, lowerBound, upperBound } from "./binarySearch";

const sorted = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// 基本的な探索（ソート済み配列が必要）
binarySearch(sorted, 7); // 6

// lower_bound / upper_bound
const arr = [1, 2, 2, 2, 3, 4, 5];
lowerBound(arr, 2); // 1（2以上の最小インデックス）
upperBound(arr, 2); // 4（2より大きい最小インデックス）
```

### 深さ優先探索 (DFS)

```typescript
import { Graph, dfsRecursive, dfsPath, dfsTraversal } from "./dfs";

const graph: Graph = new Map([
  ["A", ["B", "C"]],
  ["B", ["D", "E"]],
  ["C", ["F"]],
  ["D", []],
  ["E", []],
  ["F", []],
]);

// ノードの探索
dfsRecursive(graph, "A", "E"); // true

// パスの取得
dfsPath(graph, "A", "F"); // ["A", "C", "F"]

// 全ノードの走査
dfsTraversal(graph, "A"); // ["A", "B", "D", "E", "C", "F"]
```

### 幅優先探索 (BFS)

```typescript
import { bfs, bfsShortestPath, bfsDistance } from "./bfs";

const graph: Graph = new Map([
  ["1", ["2", "3"]],
  ["2", ["1", "4"]],
  ["3", ["1", "4"]],
  ["4", ["2", "3", "5"]],
  ["5", ["4"]],
]);

// ノードの探索
bfs(graph, "1", "5"); // true

// 最短パスの取得
bfsShortestPath(graph, "1", "5"); // ["1", "2", "4", "5"]

// 最短距離
bfsDistance(graph, "1", "5"); // 3
```

## 各アルゴリズムの選び方

- **線形探索**: データが少量、またはソートされていない場合
- **二分探索**: ソート済みの大量データから高速に検索したい場合
- **DFS**: グラフの全探索、パス探索、迷路問題など
- **BFS**: 最短経路問題、レベル順の走査が必要な場合

## ライセンス

MIT
