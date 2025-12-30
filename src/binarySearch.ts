/**
 * 二分探索（Binary Search）
 * ソート済み配列を半分に分割しながら探索するアルゴリズム
 * 時間計算量: O(log n)
 * 注意: 配列はソート済みである必要がある
 */

export function binarySearch<T>(sortedArray: T[], target: T): number {
  let left = 0;
  let right = sortedArray.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const midValue = sortedArray[mid];

    if (midValue === target) {
      return mid; // 見つかった場合
    } else if (midValue < target) {
      left = mid + 1; // 右半分を探索
    } else {
      right = mid - 1; // 左半分を探索
    }
  }

  return -1; // 見つからなかった場合
}

/**
 * 再帰版の二分探索
 */
export function binarySearchRecursive<T>(
  sortedArray: T[],
  target: T,
  left: number = 0,
  right: number = sortedArray.length - 1
): number {
  if (left > right) {
    return -1; // 見つからなかった場合
  }

  const mid = Math.floor((left + right) / 2);
  const midValue = sortedArray[mid];

  if (midValue === target) {
    return mid;
  } else if (midValue < target) {
    return binarySearchRecursive(sortedArray, target, mid + 1, right);
  } else {
    return binarySearchRecursive(sortedArray, target, left, mid - 1);
  }
}

/**
 * lower_bound: target以上の最小のインデックスを返す
 */
export function lowerBound<T>(sortedArray: T[], target: T): number {
  let left = 0;
  let right = sortedArray.length;

  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    if (sortedArray[mid] < target) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  return left;
}

/**
 * upper_bound: targetより大きい最小のインデックスを返す
 */
export function upperBound<T>(sortedArray: T[], target: T): number {
  let left = 0;
  let right = sortedArray.length;

  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    if (sortedArray[mid] <= target) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  return left;
}
