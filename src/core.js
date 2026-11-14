function log2Floor(n) {
  if (n <= 0) return -1;
  return 31 - Math.clz32(n);
}

function buildSparseTable(arr, comparator) {
  if (!Array.isArray(arr)) {
    throw new TypeError('arr must be an array');
  }
  if (typeof comparator !== 'function') {
    throw new TypeError('comparator must be a function');
  }
  const n = arr.length;
  if (n === 0) {
    return { table: [], log: [], n: 0 };
  }
  const K = log2Floor(n) + 1;
  const table = new Array(K);
  for (let k = 0; k < K; k++) {
    table[k] = new Array(n);
  }
  for (let i = 0; i < n; i++) {
    table[0][i] = i;
  }
  for (let k = 1; k < K; k++) {
    const half = 1 << (k - 1);
    const prev = table[k - 1];
    const curr = table[k];
    const limit = n - (1 << k) + 1;
    for (let i = 0; i < limit; i++) {
      const a = prev[i];
      const b = prev[i + half];
      curr[i] = comparator(arr[a], arr[b]) <= 0 ? a : b;
    }
  }
  const log = new Array(n + 1);
  log[0] = -1;
  log[1] = 0;
  for (let i = 2; i <= n; i++) {
    log[i] = log[i >> 1] + 1;
  }
  return { table, log, n };
}

class SparseTable {
  constructor(arr, comparator) {
    const { table, log, n } = buildSparseTable(arr, comparator);
    this._table = table;
    this._log = log;
    this._n = n;
    this._arr = arr;
    this._comparator = comparator;
  }

  size() {
    return this._n;
  }

  query(l, r) {
    if (!Number.isInteger(l) || !Number.isInteger(r)) {
      throw new TypeError('l and r must be integers');
    }
    if (l < 0 || r >= this._n || l > r) {
      throw new RangeError('invalid range');
    }
    const k = this._log[r - l + 1];
    const a = this._table[k][l];
    const b = this._table[k][r - (1 << k) + 1];
    return this._comparator(this._arr[a], this._arr[b]) <= 0 ? this._arr[a] : this._arr[b];
  }
}

export { SparseTable, buildSparseTable };
