import { expect, test } from "vitest";
import { fibs, fibsRec } from "./fibonacci.js";

test("fibonacci, 0", () => {
  expect(fibs(0)).toEqual([0]);
});

test("fibonacci, 1", () => {
  expect(fibs(1)).toEqual([0, 1]);
});

test("fibonacci, 2", () => {
  expect(fibs(2)).toEqual([0, 1, 1]);
});

test("fibonacci, 3", () => {
  expect(fibs(3)).toEqual([0, 1, 1, 2]);
});

test("fibonacci, 8", () => {
  expect(fibs(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13, 21]);
});

test("fibonacci, 0", () => {
  expect(fibsRec(0)).toEqual([0]);
});

test("fibonacci, 1", () => {
  expect(fibsRec(1)).toEqual([0, 1]);
});

test("fibonacci, 2", () => {
  expect(fibsRec(2)).toEqual([0, 1, 1]);
});

test("fibonacci, 3", () => {
  expect(fibsRec(3)).toEqual([0, 1, 1, 2]);
});

test("fibonacci, 8", () => {
  expect(fibsRec(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13, 21]);
});
