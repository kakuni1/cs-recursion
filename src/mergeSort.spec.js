import { expect, test } from "vitest";
import { mergeSort } from "./mergeSort";

test("merge sort, empty array", () => {
  expect(mergeSort([])).toEqual([]);
});

test("merge sort, single number", () => {
  expect(mergeSort([73])).toEqual([73]);
});

test("merge sort, already sorted", () => {
  expect(mergeSort([1, 2, 3, 4, 5])).toEqual([1, 2, 3, 4, 5]);
});

test("merge sort, small values", () => {
  expect(mergeSort([3, 2, 1, 13, 8, 5, 0, 1])).toEqual([
    0, 1, 1, 2, 3, 5, 8, 13,
  ]);
});

test("merge sort, large values", () => {
  expect(mergeSort([105, 79, 100, 110])).toEqual([79, 100, 105, 110]);
});
