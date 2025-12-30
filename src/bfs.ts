/**
 * 幅優先探索（Breadth-First Search / BFS）
 * グラフや木構造を幅方向（レベル順）に探索するアルゴリズム
 * 時間計算量: O(V + E) (V: 頂点数, E: 辺数)
 * 特徴: 最短経路を保証（辺の重みが等しい場合）
 */

import { Graph } from "./dfs";

/**
 * キューを使った BFS
 */
export function bfs(graph: Graph, start: string, target: string): boolean {
  const visited = new Set<string>();
  const queue: string[] = [start];
  visited.add(start);

  while (queue.length > 0) {
    const current = queue.shift()!;

    if (current === target) {
      return true;
    }

    const neighbors = graph.get(current) || [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }

  return false;
}

/**
 * BFSで最短パスを取得
 */
export function bfsShortestPath(
  graph: Graph,
  start: string,
  target: string
): string[] | null {
  const visited = new Set<string>();
  const queue: string[] = [start];
  const parent = new Map<string, string | null>();

  visited.add(start);
  parent.set(start, null);

  while (queue.length > 0) {
    const current = queue.shift()!;

    if (current === target) {
      // パスを再構築
      const path: string[] = [];
      let node: string | null = target;
      while (node !== null) {
        path.unshift(node);
        node = parent.get(node) ?? null;
      }
      return path;
    }

    const neighbors = graph.get(current) || [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        parent.set(neighbor, current);
        queue.push(neighbor);
      }
    }
  }

  return null; // パスが存在しない
}

/**
 * BFSで最短距離を取得
 */
export function bfsDistance(
  graph: Graph,
  start: string,
  target: string
): number {
  const visited = new Set<string>();
  const queue: Array<{ node: string; distance: number }> = [
    { node: start, distance: 0 },
  ];
  visited.add(start);

  while (queue.length > 0) {
    const { node, distance } = queue.shift()!;

    if (node === target) {
      return distance;
    }

    const neighbors = graph.get(node) || [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push({ node: neighbor, distance: distance + 1 });
      }
    }
  }

  return -1; // 到達不可能
}

/**
 * レベル順のトラバーサル
 */
export function bfsLevelOrder(graph: Graph, start: string): string[][] {
  const visited = new Set<string>();
  const queue: string[] = [start];
  const levels: string[][] = [];

  visited.add(start);

  while (queue.length > 0) {
    const levelSize = queue.length;
    const currentLevel: string[] = [];

    for (let i = 0; i < levelSize; i++) {
      const current = queue.shift()!;
      currentLevel.push(current);

      const neighbors = graph.get(current) || [];
      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }

    levels.push(currentLevel);
  }

  return levels;
}
