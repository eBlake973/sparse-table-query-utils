import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SparseTable, buildSparseTable } from '../src/core.js';

test('buildSparseTable returns empty structures for empty array', () => {
  const { table, log, n } = buildSparseTable([], (a, b) => a - b);
  assert.equal(n, 0);
  assert.deepEqual(table, []);
  assert.deepEqual(log, []);
});

test('SparseTable handles single element range', () => {
  const st = new SparseTable([42], (a, b) => a - b);
  assert.equal(st.size(), 1);
  assert.equal(st.query(0, 0), 42);
});

test('SparseTable finds minimum in range', () => {
  const arr = [5, 2, 8, 1, 9, 3];
  const st = new SparseTable(arr, (a, b) => a - b);
  assert.equal(st.query(0, 5), 1);
  assert.equal(st.query(1, 3), 1);
  assert.equal(st.query(2, 4), 1);
  assert.equal(st.query(0, 1), 2);
  assert.equal(st.query(4, 5), 3);
});

test('SparseTable finds maximum in range', () => {
  const arr = [5, 2, 8, 1, 9, 3];
  const st = new SparseTable(arr, (a, b) => b - a);
  assert.equal(st.query(0, 5), 9);
  assert.equal(st.query(0, 2), 8);
  assert.equal(st.query(3, 5), 9);
  assert.equal(st.query(1, 2), 8);
});

test('SparseTable handles duplicate values', () => {
  const arr = [3, 3, 3, 3];
  const st = new SparseTable(arr, (a, b) => a - b);
  assert.equal(st.query(0, 3), 3);
  assert.equal(st.query(1, 2), 3);
});

test('SparseTable throws on invalid range', () => {
  const st = new SparseTable([1, 2, 3], (a, b) => a - b);
  assert.throws(() => st.query(-1, 1), RangeError);
  assert.throws(() => st.query(0, 3), RangeError);
  assert.throws(() => st.query(2, 1), RangeError);
  assert.throws(() => st.query(0.5, 1), TypeError);
});

test('buildSparseTable validates arguments', () => {
  assert.throws(() => buildSparseTable('not an array', (a, b) => a - b), TypeError);
  assert.throws(() => buildSparseTable([1], 'not a function'), TypeError);
});

test('SparseTable works with objects and custom comparator', () => {
  const arr = [{ v: 3 }, { v: 1 }, { v: 4 }, { v: 1 }, { v: 5 }];
  const st = new SparseTable(arr, (a, b) => a.v - b.v);
  assert.deepEqual(st.query(0, 4), { v: 1 });
  assert.deepEqual(st.query(1, 3), { v: 1 });
});
