# sparse-table-query-utils

A tiny, dependency-free library for preprocessing a static array so that range minimum or maximum queries can be answered in O(1) time.

## Usage

```js
import { SparseTable } from 'sparse-table-query-utils';

const arr = [5, 2, 8, 1, 9, 3];
const st = new SparseTable(arr, (a, b) => a - b); // min

console.log(st.query(0, 5)); // 1
console.log(st.query(2, 4)); // 1

const maxSt = new SparseTable(arr, (a, b) => b - a); // max
console.log(maxSt.query(0, 5)); // 9
```

## Why this exists

Range minimum/maximum queries on a static array are common in competitive programming and data processing. A sparse table gives O(1) query time after O(n log n) preprocessing, at the cost of O(n log n) memory. This library exposes a minimal, predictable API: a comparator function decides the ordering, so the same class handles both min and max (and any custom ordering) without separate code paths. It deliberately does not support updates — the table is built once from an immutable snapshot of the array.

## Edge cases

- An empty array is allowed; `size()` returns 0 and any `query` call throws a `RangeError`.
- The comparator must be a function that returns a negative number if the first argument should come before the second, zero if equal, and a positive number otherwise. This matches the convention used by `Array.prototype.sort`.
- The array is captured by reference during construction; mutating it afterwards leads to undefined behaviour. Build a new table if the data changes.
- Queries are inclusive on both ends: `query(l, r)` considers elements at indices `l` through `r`.

## Performance

The window keeps a bounded buffer, so `push` is constant time and memory does not
grow with the length of the stream. `peak` and `trough` are linear in the window
size, which is the trade that keeps `push` cheap.

## Design notes

The window stores values eagerly rather than keeping running aggregates. Running
sums drift with floating point over long streams, and recomputing from a small
buffer is cheap enough that the drift is not worth the speed.

