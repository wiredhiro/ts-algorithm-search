/**
 * 探索アルゴリズムのサンプルと使用例
 */

import { linearSearch, linearSearchAll, linearSearchBy } from "./linearSearch";
import {
  binarySearch,
  binarySearchRecursive,
  lowerBound,
  upperBound,
} from "./binarySearch";
import { Graph, dfsRecursive, dfsIterative, dfsPath, dfsTraversal } from "./dfs";
import { bfs, bfsShortestPath, bfsDistance, bfsLevelOrder } from "./bfs";

// ============================================
// 1. 線形探索のデモ
// ============================================
console.log("=== 線形探索（Linear Search） ===");
const numbers = [4, 2, 7, 1, 9, 3, 6, 5, 8];

console.log("配列:", numbers);
console.log("7を探索:", linearSearch(numbers, 7)); // 2
console.log("10を探索:", linearSearch(numbers, 10)); // -1

const duplicates = [1, 2, 3, 2, 4, 2, 5];
console.log("\n重複配列:", duplicates);
console.log("2の全インデックス:", linearSearchAll(duplicates, 2)); // [1, 3, 5]

interface User {
  id: number;
  name: string;
  age: number;
}

const users: User[] = [
  { id: 1, name: "Alice", age: 25 },
  { id: 2, name: "Bob", age: 30 },
  { id: 3, name: "Charlie", age: 35 },
];

console.log("\n条件検索（age > 28）:");
const found = linearSearchBy(users, (user) => user.age > 28);
console.log(found); // { id: 2, name: 'Bob', age: 30 }

// ============================================
// 2. 二分探索のデモ
// ============================================
console.log("\n=== 二分探索（Binary Search） ===");
const sortedNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

console.log("ソート済み配列:", sortedNumbers);
console.log("7を探索（反復版）:", binarySearch(sortedNumbers, 7)); // 6
console.log("7を探索（再帰版）:", binarySearchRecursive(sortedNumbers, 7)); // 6
console.log("11を探索:", binarySearch(sortedNumbers, 11)); // -1

const sortedWithDuplicates = [1, 2, 2, 2, 3, 4, 5, 5, 6];
console.log("\n重複ありソート配列:", sortedWithDuplicates);
console.log("2のlowerBound:", lowerBound(sortedWithDuplicates, 2)); // 1
console.log("2のupperBound:", upperBound(sortedWithDuplicates, 2)); // 4

// ============================================
// 3. 深さ優先探索（DFS）のデモ
// ============================================
console.log("\n=== 深さ優先探索（DFS） ===");

// グラフの作成
//     A
//    / \
//   B   C
//  / \   \
// D   E   F
const graph: Graph = new Map([
  ["A", ["B", "C"]],
  ["B", ["D", "E"]],
  ["C", ["F"]],
  ["D", []],
  ["E", []],
  ["F", []],
]);

console.log("グラフ構造:");
console.log("    A");
console.log("   / \\");
console.log("  B   C");
console.log(" / \\   \\");
console.log("D   E   F");

console.log("\nDFS（再帰版）A→E:", dfsRecursive(graph, "A", "E")); // true
console.log("DFS（反復版）A→E:", dfsIterative(graph, "A", "E")); // true
console.log("DFS A→G（存在しない）:", dfsRecursive(graph, "A", "G")); // false

console.log("\nDFSパス A→F:", dfsPath(graph, "A", "F")); // ['A', 'C', 'F']
console.log("DFSトラバーサル:", dfsTraversal(graph, "A")); // ['A', 'B', 'D', 'E', 'C', 'F']

// ============================================
// 4. 幅優先探索（BFS）のデモ
// ============================================
console.log("\n=== 幅優先探索（BFS） ===");

// より複雑なグラフ
//   1 --- 2
//   |     |
//   3 --- 4 --- 5
const graph2: Graph = new Map([
  ["1", ["2", "3"]],
  ["2", ["1", "4"]],
  ["3", ["1", "4"]],
  ["4", ["2", "3", "5"]],
  ["5", ["4"]],
]);

console.log("グラフ構造:");
console.log("  1 --- 2");
console.log("  |     |");
console.log("  3 --- 4 --- 5");

console.log("\nBFS 1→5:", bfs(graph2, "1", "5")); // true
console.log("最短パス 1→5:", bfsShortestPath(graph2, "1", "5")); // ['1', '2', '4', '5'] or ['1', '3', '4', '5']
console.log("最短距離 1→5:", bfsDistance(graph2, "1", "5")); // 3

console.log("\nレベル順トラバーサル:");
const levels = bfsLevelOrder(graph2, "1");
levels.forEach((level, i) => {
  console.log(`  レベル ${i}: [${level.join(", ")}]`);
});

// ============================================
// アルゴリズムの比較
// ============================================
console.log("\n=== アルゴリズムの比較 ===");
console.log("┌─────────────────┬───────────────┬─────────────────────────────┐");
console.log("│ アルゴリズム     │ 時間計算量    │ 特徴                        │");
console.log("├─────────────────┼───────────────┼─────────────────────────────┤");
console.log("│ 線形探索        │ O(n)          │ ソート不要、単純            │");
console.log("│ 二分探索        │ O(log n)      │ ソート済み配列が必要        │");
console.log("│ DFS             │ O(V + E)      │ メモリ効率が良い            │");
console.log("│ BFS             │ O(V + E)      │ 最短経路を保証              │");
console.log("└─────────────────┴───────────────┴─────────────────────────────┘");

// エクスポート
export * from "./linearSearch";
export * from "./binarySearch";
export * from "./dfs";
export * from "./bfs";
