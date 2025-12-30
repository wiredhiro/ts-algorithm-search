/**
 * 深さ優先探索（Depth-First Search / DFS）
 * グラフや木構造を深さ方向に探索するアルゴリズム
 * 時間計算量: O(V + E) (V: 頂点数, E: 辺数)
 */

// グラフの隣接リスト表現
export type Graph = Map<string, string[]>;

/**
 * 再帰版 DFS
 */
export function dfsRecursive(
  graph: Graph,
  start: string,
  target: string,
  visited: Set<string> = new Set()
): boolean {
  if (start === target) {
    return true;
  }

  visited.add(start);

  const neighbors = graph.get(start) || [];
  for (const neighbor of neighbors) {
    if (!visited.has(neighbor)) {
      if (dfsRecursive(graph, neighbor, target, visited)) {
        return true;
      }
    }
  }

  return false;
}

/**
 * スタックを使った反復版 DFS
 */
export function dfsIterative(
  graph: Graph,
  start: string,
  target: string
): boolean {
  const visited = new Set<string>();
  const stack: string[] = [start];

  while (stack.length > 0) {
    const current = stack.pop()!;

    if (current === target) {
      return true;
    }

    if (visited.has(current)) {
      continue;
    }

    visited.add(current);

    const neighbors = graph.get(current) || [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        stack.push(neighbor);
      }
    }
  }

  return false;
}

/**
 * DFSでパスを取得
 */
export function dfsPath(
  graph: Graph,
  start: string,
  target: string
): string[] | null {
  const visited = new Set<string>();
  const path: string[] = [];

  function dfs(node: string): boolean {
    if (node === target) {
      path.push(node);
      return true;
    }

    visited.add(node);
    path.push(node);

    const neighbors = graph.get(node) || [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        if (dfs(neighbor)) {
          return true;
        }
      }
    }

    path.pop(); // バックトラック
    return false;
  }

  return dfs(start) ? path : null;
}

/**
 * 全てのノードを訪問（トラバーサル）
 */
export function dfsTraversal(graph: Graph, start: string): string[] {
  const visited = new Set<string>();
  const result: string[] = [];

  function dfs(node: string): void {
    visited.add(node);
    result.push(node);

    const neighbors = graph.get(node) || [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        dfs(neighbor);
      }
    }
  }

  dfs(start);
  return result;
}
