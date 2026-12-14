import test from "node:test";
import assert from "node:assert/strict";
import { clamp, roundTo } from "../src/math.ts";

test("clamp bounds values", () => {
  assert.equal(clamp(12, 0, 10), 10);
});

test("roundTo keeps digits", () => {
  assert.equal(roundTo(1.2345, 2), 1.24);
});
