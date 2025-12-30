/**
 * 線形探索（Linear Search）
 * 配列の先頭から順番に要素を探索するアルゴリズム
 * 時間計算量: O(n)
 */

export function linearSearch<T>(array: T[], target: T): number {
  for (let i = 0; i < array.length; i++) {
    if (array[i] === target) {
      return i; // 見つかった場合、インデックスを返す
    }
  }
  return -1; // 見つからなかった場合
}

/**
 * 全ての一致するインデックスを返すバージョン
 */
export function linearSearchAll<T>(array: T[], target: T): number[] {
  const indices: number[] = [];
  for (let i = 0; i < array.length; i++) {
    if (array[i] === target) {
      indices.push(i);
    }
  }
  return indices;
}

/**
 * 条件関数を使った探索
 */
export function linearSearchBy<T>(
  array: T[],
  predicate: (item: T) => boolean
): T | undefined {
  for (const item of array) {
    if (predicate(item)) {
      return item;
    }
  }
  return undefined;
}
